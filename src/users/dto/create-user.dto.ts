import { IsEmail, IsEnum, IsNotEmpty, IsString } from "class-validator";

export class CreateUserDTO {
    @IsString()
    @IsNotEmpty()
    name: string;

    @IsEmail()
    email: string;

    @IsEnum(['INTERN', 'ENGINEER', 'ADMIN', 'CEO'], {
        message: 'Valid role required'
    })
    role: 'INTERN' | 'ENGINEER' | 'ADMIN' | 'CEO';
}