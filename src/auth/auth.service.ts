import { Injectable } from '@nestjs/common';
import { UserService } from 'src/user/user.service';
import { RegisterDto } from './dto/registerUser.dto';
import bcrypt from 'bcrypt'

@Injectable()
export class AuthService {

    //logic for user register
    /*
    1. Check if the email already exists
    2. hash the password
    3. store the user into db
    4. generate jwt token
    5. send token in response.
    */

    constructor(private readonly userService: UserService){}

    async registerUser(registerUserDto: RegisterDto){
      console.log('registerDto', registerUserDto)

      const saltRounds = 10;
      const hash = await bcrypt.hash(registerUserDto.password, 10);

      return this.userService.createUser({...registerUserDto, password: hash});
    }
}
