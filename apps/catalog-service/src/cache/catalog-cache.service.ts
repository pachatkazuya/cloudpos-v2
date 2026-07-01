import { Injectable, Logger, OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Redis from 'ioredis';

const KEY_PREFIX = 'catalog:';
const DEFAULT_TTL = 300;

@Injectable()
export class CatalogCacheService implements OnModuleDestroy {
  private readonly logger = new Logger(CatalogCacheService.name);
  private readonly redis: Redis;

  constructor(config: ConfigService) {
    this.redis = new Redis({
      host: config.get<string>('REDIS_HOST', 'localhost'),
      port: config.get<number>('REDIS_PORT', 6379),
      password: config.get<string>('REDIS_PASSWORD') || undefined,
      lazyConnect: true,
    });

    this.redis.on('error', (err: Error) => {
      this.logger.warn(`Redis unavailable: ${err.message} — cache miss, serving from DB`);
    });
  }

  async get<T>(key: string): Promise<T | null> {
    try {
      const raw = await this.redis.get(KEY_PREFIX + key);
      return raw ? (JSON.parse(raw) as T) : null;
    } catch {
      return null;
    }
  }

  async set(key: string, value: unknown, ttl = DEFAULT_TTL): Promise<void> {
    try {
      await this.redis.set(KEY_PREFIX + key, JSON.stringify(value), 'EX', ttl);
    } catch {
      // fail open — service continues without cache
    }
  }

  async del(key: string): Promise<void> {
    try {
      await this.redis.del(KEY_PREFIX + key);
    } catch {
      // fail open
    }
  }

  onModuleDestroy() {
    this.redis.disconnect();
  }
}
