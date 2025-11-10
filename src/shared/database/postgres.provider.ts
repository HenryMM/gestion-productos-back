import { Pool } from 'pg';

export const PG_POOL = 'PG_POOL';

export const PostgresProvider = {
  provide: PG_POOL,
  useFactory: () => {
    const pool = new Pool({
      user: 'postgres',
      host: 'localhost',
      database: 'mi_base_de_datos',
      password: 'test123',
      port: 5432,
    });
    return pool;
  },
};
