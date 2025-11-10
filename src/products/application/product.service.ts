import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Products } from '../domain/product.entity';
import { ProductRepository } from '../domain/product.repository';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { CACHE_MANAGER, Cache } from '@nestjs/cache-manager';

@Injectable()
export class ProductService {
  constructor(
    @Inject(ProductRepository) private readonly repo: ProductRepository,
    @Inject(CACHE_MANAGER) private cacheManager:Cache,
  ) {}

  async findAll(): Promise<Products[]> {
    return this.repo.findAll();
  }

  async findOne(id: string): Promise<Products> {

    let product = await this.cacheManager.get<Products>('product_'+id);

    if (!product){
      product = await this.repo.findById(id);
      if (!product) throw new NotFoundException('Producto no encontrado');
      await this.cacheManager.set('product_'+id, product, 100000);
      console.log('Producto obtenido de BD y almacenado en cache');
    }else{
      console.log('Producto obtenido de cache');
    }
    return product as Products;
  }

  async create(dto: CreateProductDto): Promise<Products> {
    // convert precio number to string with 2 decimals to match numeric(10,2)
    const precioStr = Number(dto.precio).toFixed(2);
    // pass creation data without id; persistence layer (DB or in-memory) will generate id
    const data = {
      nombre: dto.nombre,
      descripcion: dto.descripcion ?? '',
      precio: precioStr,
      stock: dto.stock,
    };
    return this.repo.create(data as any);
  }

  async update(id: string, dto: UpdateProductDto): Promise<Products> {
    // map dto to Partial<Product>, converting precio if provided
    const partial: Partial<Products> = { ...(dto as any) };
    if (dto.precio !== undefined) {
      // convert number to string with 2 decimals
      // @ts-ignore
      partial.precio = Number(dto.precio).toFixed(2);
    }
    const updated = await this.repo.update(id, partial);
    if (!updated) throw new NotFoundException('Producto no encontrado');
    return updated;
  }

  async remove(id: string): Promise<void> {
    const ok = await this.repo.delete(id);
    if (!ok) throw new NotFoundException('Producto no encontrado');
  }
}
