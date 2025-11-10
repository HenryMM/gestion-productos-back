import { PrismaProductRepository } from '../product.prisma.repository';
import { PrismaClient } from '@prisma/client';

describe('PrismaProductRepository', () => {
  let repo: PrismaProductRepository;
  let mockPrisma: Partial<PrismaClient> & { product: any };

  beforeEach(() => {
    mockPrisma = {
      product: {
        findMany: jest.fn(),
        findUnique: jest.fn(),
        create: jest.fn(),
        update: jest.fn(),
        delete: jest.fn(),
      },
    } as any;

    repo = new PrismaProductRepository(mockPrisma as unknown as PrismaClient);
  });

  it('findAll returns mapped products', async () => {
    const dbRows = [
      { id: 'a', nombre: 'X', descripcion: 'D', precio: '1.00', stock: 10 },
    ];
    (mockPrisma.product.findMany as jest.Mock).mockResolvedValue(dbRows);

    const res = await repo.findAll();

    expect(res).toHaveLength(1);
    expect(res[0].id).toBe('a');
    expect(res[0].precio).toBe('1.00');
  });

  it('findById returns product when found', async () => {
    const row = { id: 'b', nombre: 'B', descripcion: null, precio: '2.50', stock: 5 };
    (mockPrisma.product.findUnique as jest.Mock).mockResolvedValue(row);
    const res = await repo.findById('b');
    expect(res).not.toBeNull();
    expect(res?.id).toBe('b');
  });

  it('findById returns null when not found', async () => {
    (mockPrisma.product.findUnique as jest.Mock).mockResolvedValue(null);
    const res = await repo.findById('nope');
    expect(res).toBeNull();
  });

  it('create returns created product with id', async () => {
    const createInput = { nombre: 'C', descripcion: 'c', precio: '3.00', stock: 2 };
    const created = { id: 'z', ...createInput };
    (mockPrisma.product.create as jest.Mock).mockResolvedValue(created);

    const res = await repo.create(createInput as any);
    expect(res.id).toBe('z');
    expect(res.nombre).toBe('C');
  });

  it('update returns updated product', async () => {
    const updated = { id: 'u', nombre: 'U', descripcion: '', precio: '5.00', stock: 1 };
    (mockPrisma.product.update as jest.Mock).mockResolvedValue(updated);
    const res = await repo.update('u', { nombre: 'U' });
    expect(res).not.toBeNull();
    expect(res?.id).toBe('u');
  });

  it('delete returns true when deletion succeeds', async () => {
    (mockPrisma.product.delete as jest.Mock).mockResolvedValue({});
    const res = await repo.delete('d');
    expect(res).toBe(true);
  });

  it('delete returns false when record not found (P2025)', async () => {
    const error: any = new Error('Not found');
    error.code = 'P2025';
    (mockPrisma.product.delete as jest.Mock).mockRejectedValue(error);
    const res = await repo.delete('x');
    expect(res).toBe(false);
  });
});
