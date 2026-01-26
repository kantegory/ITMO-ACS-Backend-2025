import {AppDataSource} from "../data-source";
import {User} from "../entity/User";

export class UserService {
    private userRepository = AppDataSource.getRepository(User);

    create(data: Partial<User>) {
        const user = this.userRepository.create(data);
        return this.userRepository.save(user);
    }

    all() {
        return this.userRepository.find();
    }

    one(id: string) {
        return this.userRepository.findOneBy({id});
    }

    async update(id: string, data: Partial<User>) {
        await this.userRepository.update(id, data);
        return this.one(id);
    }

    delete(id: string) {
        return this.userRepository.delete(id);
    }
}
