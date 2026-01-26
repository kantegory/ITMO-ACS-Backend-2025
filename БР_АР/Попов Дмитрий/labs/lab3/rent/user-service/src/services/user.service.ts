import dataSource from "../config/data-source";
import {User} from "../models/user.entity";
import {hashPassword} from "../utils/hash-password";

export class UserService {
    private userRepository = dataSource.getRepository(User);

    async create(data: Partial<User>) {
        const user = this.userRepository.create(data);
        if (user.password) {
            user.password = hashPassword(user.password);
        }
        return await this.userRepository.save(user);
    }

    all() {
        return this.userRepository.find();
    }

    one(id: string) {
        return this.userRepository.findOneBy({id});
    }

    async update(id: string, data: Partial<User>) {
        if (data.password) {
            data.password = hashPassword(data.password);
        }
        await this.userRepository.update(id, data);
        return this.one(id);
    }

    delete(id: string) {
        return this.userRepository.delete(id);
    }

    findByEmail(email: string) {
        return this.userRepository.findOneBy({email});
    }
}
