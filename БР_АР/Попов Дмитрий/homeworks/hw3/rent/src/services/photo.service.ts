import dataSource from "../config/data-source";
import {Photo} from "../models/photo.entity";

export class PhotoService {
    private photoRepository = dataSource.getRepository(Photo);

    create(data: Partial<Photo>) {
        const photo = this.photoRepository.create(data);
        return this.photoRepository.save(photo);
    }

    all() {
        return this.photoRepository.find();
    }

    one(id: string) {
        return this.photoRepository.findOneBy({id});
    }

    async update(id: string, data: Partial<Photo>) {
        await this.photoRepository.update(id, data);
        return this.one(id);
    }

    delete(id: string) {
        return this.photoRepository.delete(id);
    }
}
