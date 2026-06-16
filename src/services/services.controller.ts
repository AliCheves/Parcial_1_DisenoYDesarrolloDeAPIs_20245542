import { Controller, Post, Body, UseGuards, Req } from '@nestjs/common';
import { ServicesService } from './services.service';
import { CreateServiceDto } from './dto/create-service.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';

@ApiTags('services')
@Controller('services')
export class ServicesController {
  constructor(private readonly servicesService: ServicesService) {}

  @Post() // POST /services
  @UseGuards(JwtAuthGuard) // JWT Auth
  @ApiBearerAuth('JWT-auth') // Swagger Bearer
  @ApiOperation({ summary: 'Publicar un nuevo servicio (Requiere JWT)' })
  @ApiResponse({ status: 201, description: 'Servicio creado exitosamente' })
  @ApiResponse({ status: 401, description: 'No autorizado' })
  async createService(
    @Body() createServiceDto: CreateServiceDto,
    @Req() req,
  ) {
    // providerId fr JWT req.user
    return this.servicesService.create(createServiceDto, req.user);
  }
}
