import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Path,
  Body,
  SuccessResponse
} from 'tsoa';
import { BaseService } from '../services/base';
import {DeepPartial, ObjectLiteral} from 'typeorm';

export abstract class BaseCrudController<T extends ObjectLiteral> extends Controller {
  protected abstract service: BaseService<T>;

  @Get()
  public list(): Promise<T[]> {
    return this.service.list();
  }

  @Get('{id}')
  public detail(@Path() id: string): Promise<T> {
    return this.service.get(id);
  }

  @Post()
  @SuccessResponse('201')
  public create(@Body() dto: DeepPartial<T>): Promise<T> {
    return this.service.create(dto);
  }

  @Put('{id}')
  public update(@Path() id: string, @Body() dto: Partial<T>): Promise<T> {
    return this.service.update(id, dto);
  }

  @Delete('{id}')
  @SuccessResponse('204')
  public delete(@Path() id: string): Promise<void> {
    return this.service.delete(id);
  }
}
