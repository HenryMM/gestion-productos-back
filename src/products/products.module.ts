import { Module } from '@nestjs/common';
import { ProductController } from './infrastructure/product.controller';
import { ProductService } from './application/product.service';
import { ProductRepository } from './domain/product.repository';
import { PrismaProductRepository } from './infrastructure/product.prisma.repository';

@Module({
  controllers: [ProductController],
  providers: [
    ProductService,
    PrismaProductRepository,
    { provide: ProductRepository, useClass: PrismaProductRepository },
  ],
  exports: [ProductService],
})
export class ProductsModule {}
