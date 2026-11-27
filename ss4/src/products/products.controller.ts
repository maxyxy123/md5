import { Controller, Get, Patch, Delete, Post, Param, ParseIntPipe, Body, NotFoundException } from '@nestjs/common';
import { IsString, IsNotEmpty } from 'class-validator';
class UpdateProductDto { @IsString() @IsNotEmpty() name!: string; }
@Controller('products')
export class ProductsController {
  private products = new Map([[1,{id:1,name:'Keyboard',price:500000}]]);
  private find(id:number) { const p=this.products.get(id); if(!p) throw new NotFoundException('Không tìm thấy sản phẩm'); return p; }
  @Get(':id') detail(@Param('id',ParseIntPipe) id:number) {
    const p=this.find(id); const href=`/products/${id}`;
    return {...p,_links:[{rel:'self',href,method:'GET'},{rel:'update',href,method:'PATCH'},{rel:'delete',href,method:'DELETE'},{rel:'buy',href:`${href}/buy`,method:'POST'}]};
  }
  @Patch(':id') update(@Param('id',ParseIntPipe) id:number,@Body() dto:UpdateProductDto) { const p=this.find(id); p.name=dto.name; return p; }
  @Delete(':id') remove(@Param('id',ParseIntPipe) id:number) { this.find(id); this.products.delete(id); return {message:'Đã xóa'}; }
  @Post(':id/buy') buy(@Param('id',ParseIntPipe) id:number) { return {message:'Mô phỏng mua hàng',product:this.find(id)}; }
}
