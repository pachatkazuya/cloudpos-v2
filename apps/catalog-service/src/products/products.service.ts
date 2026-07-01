import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './product.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { CatalogCacheService } from '../cache/catalog-cache.service';

const ALL_KEY = 'products:all';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product) private readonly repo: Repository<Product>,
    private readonly cache: CatalogCacheService,
  ) {}

  async findAll(): Promise<Product[]> {
    const cached = await this.cache.get<Product[]>(ALL_KEY);
    if (cached) return cached;

    const products = await this.repo.find({ where: { isActive: true }, order: { name: 'ASC' } });
    await this.cache.set(ALL_KEY, products);
    return products;
  }

  async findOne(id: string): Promise<Product> {
    const cacheKey = `product:${id}`;
    const cached = await this.cache.get<Product>(cacheKey);
    if (cached) return cached;

    const product = await this.repo.findOne({ where: { id } });
    if (!product) throw new NotFoundException(`Product ${id} not found`);

    await this.cache.set(cacheKey, product);
    return product;
  }

  async create(dto: CreateProductDto): Promise<Product> {
    const existing = await this.repo.findOne({ where: { sku: dto.sku } });
    if (existing) throw new ConflictException(`SKU '${dto.sku}' already exists`);

    const product = this.repo.create(dto);
    const saved = await this.repo.save(product);
    await this.cache.del(ALL_KEY);
    return saved;
  }

  async update(id: string, dto: UpdateProductDto): Promise<Product> {
    const product = await this.findOne(id);

    if (dto.sku && dto.sku !== product.sku) {
      const skuTaken = await this.repo.findOne({ where: { sku: dto.sku } });
      if (skuTaken) throw new ConflictException(`SKU '${dto.sku}' already exists`);
    }

    Object.assign(product, dto);
    const saved = await this.repo.save(product);

    await this.cache.del(`product:${id}`);
    await this.cache.del(ALL_KEY);
    return saved;
  }

  async remove(id: string): Promise<void> {
    await this.findOne(id);
    await this.repo.update(id, { isActive: false });
    await this.cache.del(`product:${id}`);
    await this.cache.del(ALL_KEY);
  }
}
