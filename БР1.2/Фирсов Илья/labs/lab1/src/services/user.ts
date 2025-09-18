import dataSource from '../config/data-source';
import { User } from '../models/User';
import { BaseService } from './base';

export class UserService extends BaseService<User> {
  constructor() {
    super(dataSource.getRepository(User));
  }
}
