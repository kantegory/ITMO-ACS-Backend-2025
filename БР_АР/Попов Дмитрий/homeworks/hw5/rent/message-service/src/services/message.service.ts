import dataSource from "../config/data-source";
import {Message} from "../models/message.entity";

export class MessageService {
    private messageRepository = dataSource.getRepository(Message);

    create(data: Partial<Message>) {
        const message = this.messageRepository.create(data);
        return this.messageRepository.save(message);
    }

    all() {
        return this.messageRepository.find();
    }

    one(id: string) {
        return this.messageRepository.findOneBy({id});
    }

    async update(id: string, data: Partial<Message>) {
        await this.messageRepository.update(id, data);
        return this.one(id);
    }

    delete(id: string) {
        return this.messageRepository.delete(id);
    }
}
