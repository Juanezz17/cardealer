import { HttpException, Injectable } from '@nestjs/common';
import { CreateBrandDto } from './dto/create-brand.dto';
import { UpdateBrandDto } from './dto/update-brand.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class BrandsService {

  constructor(private prisma: PrismaService) {}


  async create(createBrandDto: CreateBrandDto) {
    const brand = await this.prisma.brands.findFirst({
      where: { name: createBrandDto.name }
    });
    if (brand

    ) {
      throw new HttpException(
        {
          success: false,
          error: 'Brand already exists'
        },
        404
      
      );
    } else {
      const BrandCreada = await this.prisma.brands.create({
        data: createBrandDto
      });
    }
  
    return {
      "success": true,
      "brand": createBrandDto
    };
  }

  async findAll() {
    const resultadosBrands = await this.prisma.brands.findMany({
      orderBy: [{name : 'desc'}]
    });
    // Si no hay marcas en bd
    if (resultadosBrands.length === 0) {
      throw new HttpException(
        {
          success: false,
          error: 'brands empty'
        },
        404
      );
    }else{
      return {
        "success": true,
        "brands": resultadosBrands
      }
    }
  }

  async findOne(id: number) {
    let marca = await this.prisma.brands.findFirst(
      { 
        where: { id: id }
      }
    );
    if (!marca) {
      //HttpException
      //1-  codigo de status HTTP a lanzar
      throw new HttpException(
        {
        status: 404,
        error: 'Brand not found'
        }, 404
      );
    }else {
      return marca;
    }
  }

  async update(id: number, updateBrandDto: UpdateBrandDto) {
    const brand = await this.prisma.brands.findUnique({
      where: { id }
    });
    if (!brand) {
      throw new HttpException(
        {
          status: 404,
          error: 'Brand not found'
        }, 404
      );
    }
    await this.prisma.brands.update({
      where: { id },
      data: updateBrandDto
    });
    return {
      "success": true,
      "update_id": id
    };
  }

  async remove(id: number) {
    const brand = await this.findOne(id);
    if (!brand) {
      throw new HttpException(
        {
          success: false,
          error: 'brand to delete not found'
        },
        404
      );
    }
    await this.prisma.brands.delete({
      where: { id: id }
    });
    return {
      "success": true,
      "deleted_id": id
    };
  }
}
