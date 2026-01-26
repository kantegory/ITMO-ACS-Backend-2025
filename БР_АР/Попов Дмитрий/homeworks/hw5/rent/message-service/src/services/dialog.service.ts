import dataSource from "../config/data-source";
import {Dialog} from "../models/dialog.entity";

export class DialogService {
    private dialogRepository = dataSource.getRepository(Dialog);

    create(data: Partial<Dialog>) {
        const dialog = this.dialogRepository.create(data);
        return this.dialogRepository.save(dialog);
    }

    all() {
        return this.dialogRepository.find();
    }

    one(id: string) {
        return this.dialogRepository.findOneBy({id});
    }

    findByPropertyAndTenant(propertyId: string, tenantId: string) {
        return this.dialogRepository.findOneBy({property_id: propertyId, tenant_id: tenantId});
    }

    async update(id: string, data: Partial<Dialog>) {
        await this.dialogRepository.update(id, data);
        return this.one(id);
    }

    delete(id: string) {
        return this.dialogRepository.delete(id);
    }
}
