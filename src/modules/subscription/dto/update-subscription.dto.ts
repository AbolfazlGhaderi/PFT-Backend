import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsISO8601, IsNotEmpty, IsNumber, IsOptional, IsString, MaxLength } from 'class-validator';

import { SubscriptionIntervalENUM, SubscriptionStatusENUM } from '@enums';

export class UpdateSubscriptionDTO {
  @ApiProperty({ example: 1, description: 'Subscription ID' })
  @IsNumber()
  @IsNotEmpty()
  id!: number;

  @ApiProperty({ example: 'Spotify Premium', description: 'Subscription title', required: false })
  @IsString()
  @IsOptional()
  @MaxLength(150)
  title?: string;

  @ApiProperty({ example: 1, description: 'Linked Transaction ID', required: false })
  @IsNumber()
  @IsOptional()
  transactionId?: number;

  @ApiProperty({
    example: SubscriptionIntervalENUM.MONTHLY,
    description: '1: Daily, 2: Weekly, 3: Monthly, 4: Quarterly, 5: Semiannually, 6: Yearly',
    required: false,
  })
  @IsEnum(SubscriptionIntervalENUM)
  @IsOptional()
  billingInterval?: number;

  @ApiProperty({
    example: SubscriptionStatusENUM.ACTIVE,
    description: '1: Active, 2: Paused, 3: Cancelled, 4: Expired',
    required: false,
  })
  @IsEnum(SubscriptionStatusENUM)
  @IsOptional()
  status?: number;

  @ApiProperty({ example: '2026-11-25T00:00:00.000Z', description: 'Start date (ISO 8601)', required: false })
  @IsISO8601()
  @IsOptional()
  startDate?: string;

  @ApiProperty({ example: '2026-12-25T00:00:00.000Z', description: 'End date (ISO 8601)', required: false })
  @IsISO8601()
  @IsOptional()
  endDate?: string;

  @ApiProperty({ example: 'Monthly music streaming subscription', description: 'Description', required: false })
  @IsString()
  @IsOptional()
  description?: string;
}
