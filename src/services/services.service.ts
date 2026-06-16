import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Service } from './entities/service.entity';
import { CreateServiceDto } from './dto/create-service.dto';
import { User } from '../users/entities/user.entity';

@Injectable()
export class ServicesService {
  constructor(
    @InjectRepository(Service)
    private readonly serviceRepository: Repository<Service>,
  ) {}

  async create(createServiceDto: CreateServiceDto, provider: User): Promise<Service> {
    const service = this.serviceRepository.create({
      ...createServiceDto,
      provider, // Map relation
    });
    return this.serviceRepository.save(service);
  }

  async findAllPublic() {
    const services = await this.serviceRepository.find({
      relations: {
        provider: true,
      },
    });

    // Map response fields
    return services.map((s) => ({
      id: s.id,
      title: s.title,
      category: s.category,
      description: s.description,
      price: Number(s.price),
      freelancerName: s.provider ? s.provider.name : 'Sin proveedor',
    }));
  }
}
