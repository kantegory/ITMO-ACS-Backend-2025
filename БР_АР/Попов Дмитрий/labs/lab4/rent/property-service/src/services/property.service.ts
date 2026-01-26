import dataSource from "../config/data-source";
import {Property} from "../models/property.entity";

export class PropertyService {
    private propertyRepository = dataSource.getRepository(Property);

    create(data: Partial<Property>) {
        const property = this.propertyRepository.create(data);
        return this.propertyRepository.save(property);
    }

    all() {
        return this.propertyRepository.find();
    }

    one(id: string) {
        return this.propertyRepository.findOneBy({id});
    }

    async update(id: string, data: Partial<Property>) {
        await this.propertyRepository.update(id, data);
        return this.one(id);
    }

    delete(id: string) {
        return this.propertyRepository.delete(id);
    }
}
