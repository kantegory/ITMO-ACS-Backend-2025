import {Body, Post, BadRequestError, UnauthorizedError} from 'routing-controllers';
import {OpenAPI, ResponseSchema} from 'routing-controllers-openapi';
import {IsString, IsEmail} from 'class-validator';
import {Type} from 'class-transformer';
import jwt from 'jsonwebtoken';

import SETTINGS from '../config/settings';

import EntityController from '../common/entity-controller';
import BaseController from '../common/base-controller';

import {User} from '../models/user.entity';

import checkPassword from '../utils/check-password';
import {UserService} from '../services/user.service';

class LoginDto {
    @IsEmail()
    @Type(() => String)
    email: string;

    @IsString()
    @Type(() => String)
    password: string;
}

class LoginResponseDto {
    @IsString()
    @Type(() => String)
    accessToken: string;
}

class ErrorResponseDto {
    @IsString()
    @Type(() => String)
    message: string;
}

const userService = new UserService();

@EntityController({
    baseRoute: '/auth',
    entity: User,
})
class AuthController extends BaseController {
    @Post('/login')
    @OpenAPI({summary: 'Login'})
    @ResponseSchema(LoginResponseDto, {statusCode: 200})
    @ResponseSchema(ErrorResponseDto, {statusCode: 400})
    async login(
        @Body({type: LoginDto}) loginData: LoginDto,
    ): Promise<LoginResponseDto | ErrorResponseDto> {
        const {email, password} = loginData;
        const user = await userService.findByEmail(email);

        if (!user) {
            throw new BadRequestError('User is not found');
        }

        const userPassword = user.password;
        const isPasswordCorrect = checkPassword(userPassword, password);

        if (!isPasswordCorrect) {
            throw new UnauthorizedError('Password or email is incorrect');
        }

        const accessToken = jwt.sign(
            {user: {id: user.id}},
            SETTINGS.JWT_SECRET_KEY,
            {
                expiresIn: SETTINGS.JWT_ACCESS_TOKEN_LIFETIME,
            },
        );

        return {accessToken};
    }
}

export default AuthController;
