import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query } from '@nestjs/common';
import { ApiBearerAuth } from '@nestjs/swagger';

import { ApiPaginationQueryParams } from '@decorators';
import { PaginationQueryParamsDTO } from '@DTOs';
import { ApiResponseT } from '@types';

import { SubscriptionService } from './subscription.service.js';
import { CreateSubscriptionDTO, UpdateSubscriptionDTO } from './dto/index.js';
import { ApiCreateSubscriptionSwaggerConfig, ApiFindAllSubscriptionSwaggerConfig, ApiUpdateSubscriptionSwaggerConfig } from './swagger/index.js';

@Controller('subscription')
export class SubscriptionController {
  constructor(private readonly subscriptionService: SubscriptionService) {}

  @ApiCreateSubscriptionSwaggerConfig()
  @Post()
  async create(@Body() createSubscriptionDTO: CreateSubscriptionDTO): Promise<ApiResponseT> {
    return await this.subscriptionService.create(createSubscriptionDTO);
  }

  @ApiFindAllSubscriptionSwaggerConfig()
  @Get('find')
  @ApiPaginationQueryParams()
  async find(@Query() queryParams: PaginationQueryParamsDTO): Promise<ApiResponseT> {
    return await this.subscriptionService.find(queryParams);
  }

  @ApiUpdateSubscriptionSwaggerConfig()
  @Patch()
  async update(@Body() updateSubscriptionDTO: UpdateSubscriptionDTO): Promise<ApiResponseT> {
    return await this.subscriptionService.update(updateSubscriptionDTO);
  }

  @Delete(':id')
  @ApiBearerAuth('Authorization')
  async delete(@Param('id', new ParseIntPipe()) id: number): Promise<ApiResponseT> {
    return await this.subscriptionService.delete(id);
  }
}
