import { Body, Controller, Delete, Get, Param, Post, Put, Logger, Inject } from '@nestjs/common';
import { ProductService } from '../application/product.service';
import { CreateProductDto } from '../application/dto/create-product.dto';
import { UpdateProductDto } from '../application/dto/update-product.dto';
import { Products } from '../domain/product.entity';

@Controller('products')
export class ProductController {
  private readonly logger = new Logger(ProductController.name);

  constructor(private readonly service: ProductService
  ) {}

  @Get()
  async findAll(): Promise<Products[]> {

    this.logger.log('Listando productos');
    return this.service.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<Products> {
    this.logger.log(`Obteniendo producto ${id}`);
    return this.service.findOne(id);
  }

  @Post()
  async create(@Body() dto: CreateProductDto): Promise<Products> {
    this.logger.log('Creando producto');
    return this.service.create(dto);
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() dto: UpdateProductDto): Promise<Products> {
    this.logger.log(`Actualizando producto ${id}`);
    return this.service.update(id, dto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string): Promise<void> {
    this.logger.log(`Eliminando producto ${id}`);
    return this.service.remove(id);
  }
}
