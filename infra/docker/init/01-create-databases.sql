-- Creates all per-service databases on first container start.
-- PostgreSQL init scripts run only when the data directory is empty (fresh volume).

SELECT 'CREATE DATABASE cloudpos_auth'
  WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'cloudpos_auth')\gexec

SELECT 'CREATE DATABASE cloudpos_catalog'
  WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'cloudpos_catalog')\gexec

SELECT 'CREATE DATABASE cloudpos_inventory'
  WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'cloudpos_inventory')\gexec

SELECT 'CREATE DATABASE cloudpos_orders'
  WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'cloudpos_orders')\gexec

SELECT 'CREATE DATABASE cloudpos_reporting'
  WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'cloudpos_reporting')\gexec

SELECT 'CREATE DATABASE cloudpos_payments'
  WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'cloudpos_payments')\gexec

GRANT ALL PRIVILEGES ON DATABASE cloudpos_auth TO cloudpos;
GRANT ALL PRIVILEGES ON DATABASE cloudpos_catalog TO cloudpos;
GRANT ALL PRIVILEGES ON DATABASE cloudpos_inventory TO cloudpos;
GRANT ALL PRIVILEGES ON DATABASE cloudpos_orders TO cloudpos;
GRANT ALL PRIVILEGES ON DATABASE cloudpos_reporting TO cloudpos;
GRANT ALL PRIVILEGES ON DATABASE cloudpos_payments TO cloudpos;
