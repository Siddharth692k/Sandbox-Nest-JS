import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDTO } from './dto/create-user.dto';
import { UpdateUserDTO } from './dto/update-user.dto';

@Injectable()
export class UsersService {
    private users = [
        {
            "id": 1,
            "name": "David Clark",
            "email": "david@starboy.com",
            "role": "ENGINEER"
        },
        {
            "id": 2,
            "name": "Esha Gupta",
            "email": "esha@starboy.com",
            "role": "ADMIN"
        },
        {
            "id": 3,
            "name": "Ryan Lee",
            "email": "ryan@starboy.com",
            "role": "CEO"
        },
        {
            "id": 4,
            "name": "Chloe Brown",
            "email": "chloe@starboy.com",
            "role": "INTERN"
        },
        {
            "id": 5,
            "name": "Arjun Patel",
            "email": "arjun@starboy.com",
            "role": "ENGINEER"
        }
    ]

    findAll(role?: 'INTERN' | 'ENGINEER' | 'ADMIN' | 'CEO') {
        if(role) {
            const rolesArray = this.users?.filter(user => user?.role === role);
            if(rolesArray?.length === 0) {
                throw new NotFoundException('User role not found')
            }
            return rolesArray;
        }
        return this.users
    }

    findOne(id : number) {
        const user = this.users?.find(user => user?.id === id)
        if(!user) throw new NotFoundException('User not found')
        return user
    }

    create(createUserDTO : CreateUserDTO) {
        const usersByHighestId = [...this.users]?.sort((a,b) => b.id - a?.id);
        const newUser = {
            id: usersByHighestId[0]?.id + 1,
            ...createUserDTO
        }
        this.users.push(newUser)
        return newUser
    }

    update(id: number, updateUserDTO : UpdateUserDTO) {
        this.users = this.users.map(user => {
            if(user?.id === id) {
                return {...user, ...updateUserDTO}
            }
            return user
        })

        return this.findOne(id)
    }

    delete(id: number) {
        const removedUser = this.findOne(id)

        this.users = this.users.filter(user => user.id !== id)

        return removedUser
    }
}

