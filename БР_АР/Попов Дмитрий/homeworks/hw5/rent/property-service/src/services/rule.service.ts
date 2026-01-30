import dataSource from "../config/data-source";
import {Rule} from "../models/rule.entity";

export class RuleService {
    private ruleRepository = dataSource.getRepository(Rule);

    create(data: Partial<Rule>) {
        const rule = this.ruleRepository.create(data);
        return this.ruleRepository.save(rule);
    }

    all() {
        return this.ruleRepository.find();
    }

    one(id: string) {
        return this.ruleRepository.findOneBy({id});
    }

    findByPropertyId(propertyId: string) {
        return this.ruleRepository.findBy({property_id: propertyId});
    }

    async update(id: string, data: Partial<Rule>) {
        await this.ruleRepository.update(id, data);
        return this.one(id);
    }

    delete(id: string) {
        return this.ruleRepository.delete(id);
    }
    
    deleteByPropertyId(propertyId: string) {
        return this.ruleRepository.delete({property_id: propertyId});
    }
}
