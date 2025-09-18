import { Route, Tags, Get, Post, Put, Delete, Path, Body, SuccessResponse } from 'tsoa';
import { User } from '../models/User';
import { CreateUserDTO, UpdateUserDTO } from '../models/UserDTO';
import { UserService } from '../services/user';

@Route('users')
@Tags('User')
export class UserController {
  private service = new UserService();

  @Get()
  public list(): Promise<User[]> {
    return this.service.list();
  }

  @Get('{id}')
  public detail(@Path() id: string): Promise<User> {
    return this.service.get(id);
  }

  @Post()
  @SuccessResponse('201')
  public create(@Body() dto: CreateUserDTO): Promise<User> {
    return this.service.create(dto);
  }

  @Put('{id}')
  public update(@Path() id: string, @Body() dto: UpdateUserDTO): Promise<User> {
    return this.service.update(id, dto);
  }

  @Delete('{id}')
  @SuccessResponse('204')
  public delete(@Path() id: string): Promise<void> {
    return this.service.delete(id);
  }
}
