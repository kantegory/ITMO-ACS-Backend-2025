import { Repository, DeepPartial, ObjectLiteral } from 'typeorm';

export abstract class BaseService<T extends ObjectLiteral> {
  protected constructor(protected readonly repo: Repository<T>) {}

  public list(): Promise<T[]> {
    return this.repo.find();
  }

  public async get(id: string): Promise<T> {
    const ent = await this.repo.findOneBy({ id } as any);
    if (!ent) throw new Error(`${this.repo.metadata.name}(${id}) not found`);
    return ent;
  }

  public create(dto: DeepPartial<T>): Promise<T> {
    return this.repo.save(this.repo.create(dto));
  }

  public async update(id: string, dto: Partial<T>): Promise<T> {
    await this.repo.update(id, dto);
    return this.get(id);
  }

  public async delete(id: string): Promise<void> {
    const res = await this.repo.delete(id);
    if (res.affected === 0) throw new Error(`${this.repo.metadata.name}(${id}) not found`);
  }
}
