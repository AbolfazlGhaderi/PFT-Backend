import { applyDecorators, HttpStatus } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';

import { API_TAG } from './constant.js';

const statusCode = HttpStatus.OK;

export function ApiFindAllSubscriptionSwaggerConfig() {
  return applyDecorators(
    ApiTags(API_TAG),
    ApiBearerAuth('Authorization'),
    ApiOperation({ summary: 'Find Subscriptions' }),
    ApiQuery({
      name: 'queries',
      required: false,
      type: 'object',
      examples: { simpleRequest: { value: { page: 1, limit: 15, fields: ['*'], orderBy: { id: 'DESC' }, where: {} } } },
    }),
    ApiResponse({
      status: statusCode,
      description: 'Request submitted successfully',
      content: {
        'application/json': {
          examples: {
            simpleResponse: {
              summary: 'Simple pagination response',
              description: 'Simple pagination response',
              value: {
                ok: true,
                statusCode,
                timestamp: 1750000000000,
                data: {
                  total: 1,
                  page: 1,
                  limit: 15,
                  pageCount: 1,
                  hasPrevPage: false,
                  hasNextPage: false,
                  items: [
                    {
                      id: 1,
                      title: 'Spotify Premium',
                      user: 1,
                      transaction: 1,
                      billingInterval: 3,
                      status: 1,
                      startDate: '2026-11-25T00:00:00.000Z',
                      endDate: null,
                      description: 'Monthly music subscription',
                      createdAt: '2026-11-25T00:00:00.000Z',
                      createdBy: null,
                      modifiedAt: '2026-11-25T00:00:00.000Z',
                      modifiedBy: null,
                      isDeleted: 0,
                    },
                  ],
                },
              },
            },
          },
        },
      },
    }),
  );
}
