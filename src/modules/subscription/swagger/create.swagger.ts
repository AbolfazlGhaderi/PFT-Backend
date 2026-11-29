import { applyDecorators, HttpStatus } from '@nestjs/common';
import { ApiBearerAuth, ApiBody, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

import { API_TAG } from './constant.js';

const statusCode = HttpStatus.CREATED;

export function ApiCreateSubscriptionSwaggerConfig() {
  return applyDecorators(
    ApiTags(API_TAG),
    ApiBearerAuth('Authorization'),
    ApiOperation({ summary: 'Create Subscription' }),
    ApiBody({
      type: 'object',
      examples: {
        default: {
          value: {
            userId: 1,
            title: 'Spotify Premium',
            transactionId: 1,
            billingInterval: 3,
            status: 1,
            description: 'Monthly music subscription',
          },
        },
      },
    }),
    ApiResponse({
      status: statusCode,
      description: 'Subscription created successfully',
      content: {
        'application/json': {
          examples: {
            simpleResponse: {
              summary: 'Created subscription response',
              description: 'Created subscription response',
              value: {
                ok: true,
                statusCode,
                timestamp: 1750000000000,
                data: {
                  id: 1,
                  userId: 1,
                  transactionId: 1,
                  title: 'Spotify Premium',
                  billingInterval: 3,
                  status: 1,
                  startDate: '2026-11-25T00:00:00.000Z',
                  endDate: null,
                  description: 'Monthly music subscription',
                },
              },
            },
          },
        },
      },
    }),
  );
}
