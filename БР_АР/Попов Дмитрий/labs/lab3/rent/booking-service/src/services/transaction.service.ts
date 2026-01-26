import dataSource from "../config/data-source";
import {Transaction} from "../models/transaction.entity";

export class TransactionService {
    private transactionRepository = dataSource.getRepository(Transaction);

    create(data: Partial<Transaction>) {
        const transaction = this.transactionRepository.create(data);
        return this.transactionRepository.save(transaction);
    }

    all() {
        return this.transactionRepository.find();
    }

    one(id: string) {
        return this.transactionRepository.findOneBy({id});
    }

    async update(id: string, data: Partial<Transaction>) {
        await this.transactionRepository.update(id, data);
        return this.one(id);
    }

    delete(id: string) {
        return this.transactionRepository.delete(id);
    }
}
