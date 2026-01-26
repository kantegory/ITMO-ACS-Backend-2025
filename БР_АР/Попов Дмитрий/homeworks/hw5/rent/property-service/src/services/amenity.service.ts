import dataSource from "../config/data-source";
import {Amenity} from "../models/amenity.entity";

export class AmenityService {
    private amenityRepository = dataSource.getRepository(Amenity);

    create(data: Partial<Amenity>) {
        const amenity = this.amenityRepository.create(data);
        return this.amenityRepository.save(amenity);
    }

    all() {
        return this.amenityRepository.find();
    }

    one(id: string) {
        return this.amenityRepository.findOneBy({id});
    }

    findByPropertyId(propertyId: string) {
        return this.amenityRepository.findBy({property_id: propertyId});
    }

    async update(id: string, data: Partial<Amenity>) {
        await this.amenityRepository.update(id, data);
        return this.one(id);
    }

    delete(id: string) {
        return this.amenityRepository.delete(id);
    }
    
    deleteByPropertyId(propertyId: string) {
        return this.amenityRepository.delete({property_id: propertyId});
    }
}
