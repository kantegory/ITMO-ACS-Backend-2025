import {Response} from 'express';
import {Repository, ObjectLiteral} from 'typeorm';

abstract class BaseController {
    repository!: Repository<ObjectLiteral>;

    success(res: Response, data: any, statusCode = 200) {
        return res.status(statusCode).json(data);
    }

    error(res: Response, message: string, statusCode = 400) {
        return res.status(statusCode).json({message});
    }
}

export default BaseController;
