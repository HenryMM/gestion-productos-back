import { PrismaClient } from '@prisma/client';

export const PRISMA_CLIENT = 'PRISMA_CLIENT';

export const PrismaProvider = {
  provide: PRISMA_CLIENT,
  useFactory: async () => {
    const client = new PrismaClient();
    await client.$connect();
    return client;
  },
};
