import { applyDecorators, HttpStatus } from '@nestjs/common';
import { ApiBearerAuth, ApiBody, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

import { API_TAG } from './constant.js';

const statusCode = HttpStatus.OK;

export function ApiUpdateSubscriptionSwaggerConfig() {
  return applyDecorators(
    ApiTags(API_TAG),
    ApiBearerAuth('Authorization'),
    ApiOperation({ summary: 'Update Subscription' }),
    ApiBody({ type: 'object', examples: { default: { value: { id: 1, status: 2 } } } }),
    ApiResponse({
      status: statusCode,
      description: 'Subscription updated successfully',
      content: {
        'application/json': {
          examples: {
            simpleResponse: {
              summary: 'Updated subscription response',
              description: 'Updated subscription response',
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
                  status: 2,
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
