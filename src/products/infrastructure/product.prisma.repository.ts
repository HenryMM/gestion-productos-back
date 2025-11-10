import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { PRISMA_CLIENT } from '../../shared/prisma/prisma.provider';
import { Products } from '../domain/product.entity';
import { ProductRepository } from '../domain/product.repository';

@Injectable()
export class PrismaProductRepository implements ProductRepository {
  constructor(@Inject(PRISMA_CLIENT) private readonly prisma: PrismaClient) {}

  private mapRecord(r: any): Products {
    return new Products(
      r.id,
      r.nombre,
      r.descripcion ?? '',
      // decimal from Prisma -> convert to string to match domain
      String(r.precio),
      r.stock,
    );
  }

  async findAll(): Promise<Products[]> {
    const rows = await this.prisma.product.findMany();
    return rows.map((r) => this.mapRecord(r));
  }

  async findById(id: string): Promise<Products | null> {
    const r = await this.prisma.product.findUnique({ where: { id } });
    if (!r) return null;
    return this.mapRecord(r);
  }

  async create(product: Omit<Products, 'id'>): Promise<Products> {
    const created = await this.prisma.product.create({
      data: {
        nombre: product.nombre,
        descripcion: product.descripcion,
        precio: product.precio, // Prisma accepts string for Decimal
        stock: product.stock,
      },
    });
    return this.mapRecord(created);
  }

  async update(id: string, partial: Partial<Products>): Promise<Products | null> {
    try {
      const data: any = { ...partial };
      if (partial.precio !== undefined) data.precio = partial.precio;
      const updated = await this.prisma.product.update({ where: { id }, data });
      return this.mapRecord(updated);
    } catch (e: any) {
      if (e.code === 'P2025') return null; // record to update not found
      throw e;
    }
  }

  async delete(id: string): Promise<boolean> {
    try {
      await this.prisma.product.delete({ where: { id } });
      return true;
    } catch (e: any) {
      if (e.code === 'P2025') return false;
      throw e;
    }
  }
}
