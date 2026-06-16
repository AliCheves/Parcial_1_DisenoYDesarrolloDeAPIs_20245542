import { Controller, Get } from '@nestjs/common';
import { ServicesService } from './services.service';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

@ApiTags('public') // Swagger Group
@Controller('public')
export class PublicController {
  constructor(private readonly servicesService: ServicesService) {}

  @Get('services') // GET /public/services
  @ApiOperation({ summary: 'Obtener catálogo de servicios (Público - Sin Token)' })
  @ApiResponse({ status: 200, description: 'Catálogo de servicios disponibles con nombre del freelancer' })
  async getServices() {
    return this.servicesService.findAllPublic();
  }
}
