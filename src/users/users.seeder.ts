import { Injectable, OnApplicationBootstrap } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';

@Injectable()
export class UsersSeeder implements OnApplicationBootstrap {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async onApplicationBootstrap() {
    const count = await this.userRepository.count();
    if (count === 0) {
      // Seed default freelancers
      const seedUsers = [
        this.userRepository.create({
          email: 'freelancer@test.com',
          name: 'John Doe',
          password: 'password123',
        }),
        this.userRepository.create({
          email: 'jane.design@test.com',
          name: 'Jane Smith',
          password: 'designpass123',
        }),
      ];

      await this.userRepository.save(seedUsers);
      console.log('--- SEED COMPLETADO: Usuarios cargados ---');
    }
  }
}
