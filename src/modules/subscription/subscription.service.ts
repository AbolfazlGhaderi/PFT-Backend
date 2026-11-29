import { EntityManager } from '@mikro-orm/postgresql';
import { Injectable } from '@nestjs/common';
import { LoggerService } from 'logger-nestjs';
import { ClsService } from 'nestjs-cls';

import { SubscriptionEntity } from '@database/entities/subscription.entity.js';
import { TransactionEntity } from '@database/entities/transaction.entity.js';
import { SubscriptionRepository } from '@database/repositories/subscription.repository.js';
import { TransactionRepository } from '@database/repositories/transaction.repository.js';
import { UserRepository } from '@database/repositories/user.repository.js';
import { API_ERROR_CODES } from '@constants';
import { PaginationQueryParamsDTO } from '@DTOs';
import { SubscriptionIntervalENUM, SubscriptionStatusENUM } from '@enums';
import { ApiException } from '@exceptionsFilters';
import { ApiResponseT, PaginationQueryParamT } from '@types';

import { CreateSubscriptionDTO, UpdateSubscriptionDTO } from './dto/index.js';

@Injectable()
export class SubscriptionService {
  private readonly logger: LoggerService;

  constructor(
    private readonly em: EntityManager,
    private readonly clsService: ClsService,
    private readonly subscriptionRepository: SubscriptionRepository,
    private readonly userRepository: UserRepository,
    private readonly transactionRepository: TransactionRepository,
    logger: LoggerService,
  ) {
    this.logger = logger.child(SubscriptionService.name);
  }

  async find(queryParams: PaginationQueryParamsDTO): Promise<ApiResponseT> {
    this.logger.verbose(`find | Data: ${JSON.stringify(queryParams)}`);
    // oxlint-disable-next-line typescript/no-unnecessary-type-assertion
    const [items, total] = await this.subscriptionRepository.advanceFinder(queryParams as PaginationQueryParamT<SubscriptionEntity>, this.clsService);

    return { type: 'pagination', data: { total, items } };
  }

  async create(createSubscriptionDTO: CreateSubscriptionDTO): Promise<ApiResponseT> {
    this.logger.verbose(`createSubscription | Data: ${JSON.stringify(createSubscriptionDTO)}`);

    const user = await this.userRepository.findOne({ id: createSubscriptionDTO.userId });
    if (!user) {
      this.logger.error(`User not found with ID: ${createSubscriptionDTO.userId}`);
      throw new ApiException(API_ERROR_CODES.USER_NOT_FOUND);
    }

    const transaction = await this.resolveTransaction(createSubscriptionDTO.transactionId);

    const subscription = this.subscriptionRepository.create({
      user,
      title: createSubscriptionDTO.title,
      transaction,
      billingInterval: createSubscriptionDTO.billingInterval ?? SubscriptionIntervalENUM.MONTHLY,
      status: createSubscriptionDTO.status ?? SubscriptionStatusENUM.ACTIVE,
      startDate: createSubscriptionDTO.startDate ? new Date(createSubscriptionDTO.startDate) : new Date(),
      endDate: createSubscriptionDTO.endDate ? new Date(createSubscriptionDTO.endDate) : undefined,
      description: createSubscriptionDTO.description,
      isDeleted: 0,
    });

    await this.em.flush();
    this.logger.log(`Subscription created with ID: ${subscription.id}`);
    return {
      type: 'object',
      data: this.toResponseData(subscription),
    };
  }

  async update(updateSubscriptionDTO: UpdateSubscriptionDTO): Promise<ApiResponseT> {
    this.logger.verbose(`update | id: ${updateSubscriptionDTO.id} | Data: ${JSON.stringify(updateSubscriptionDTO)}`);

    const subscription = await this.subscriptionRepository.findOne({ id: updateSubscriptionDTO.id });
    if (!subscription) {
      this.logger.error(`Subscription not found with ID: ${updateSubscriptionDTO.id}`);
      throw new ApiException(API_ERROR_CODES.SUBSCRIPTION_NOT_FOUND);
    }

    if (updateSubscriptionDTO.transactionId !== undefined) {
      subscription.transaction = await this.resolveTransaction(updateSubscriptionDTO.transactionId, subscription.id);
    }

    subscription.title = updateSubscriptionDTO.title ?? subscription.title;
    subscription.billingInterval = updateSubscriptionDTO.billingInterval ?? subscription.billingInterval;
    subscription.status = updateSubscriptionDTO.status ?? subscription.status;
    if (updateSubscriptionDTO.startDate) subscription.startDate = new Date(updateSubscriptionDTO.startDate);
    if (updateSubscriptionDTO.endDate) subscription.endDate = new Date(updateSubscriptionDTO.endDate);
    subscription.description = updateSubscriptionDTO.description ?? subscription.description;

    await this.em.flush();
    this.logger.log(`Subscription updated with ID: ${updateSubscriptionDTO.id}`);
    return {
      type: 'object',
      data: this.toResponseData(subscription),
    };
  }

  async delete(id: number): Promise<ApiResponseT> {
    this.logger.verbose(`delete | id: ${id}`);

    const subscription = await this.subscriptionRepository.findOne({ id });
    if (!subscription) {
      this.logger.error(`Subscription not found with ID: ${id}`);
      throw new ApiException(API_ERROR_CODES.SUBSCRIPTION_NOT_FOUND);
    }

    subscription.isDeleted = 1;
    await this.em.flush();
    this.logger.log(`Subscription deleted with ID: ${id}`);
    return {
      type: 'withoutResponse',
    };
  }

  private async resolveTransaction(transactionId?: number, excludeSubscriptionId?: number): Promise<TransactionEntity | undefined> {
    if (transactionId === undefined) return undefined;
    const transaction = await this.transactionRepository.findOne({ id: transactionId });
    if (!transaction) {
      this.logger.error(`Transaction not found with ID: ${transactionId}`);
      throw new ApiException(API_ERROR_CODES.TRANSACTION_NOT_FOUND);
    }

    const existing = await this.subscriptionRepository.findOne({
      transaction: transactionId,
      ...(excludeSubscriptionId !== undefined ? { id: { $ne: excludeSubscriptionId } } : {}),
    });
    if (existing) {
      this.logger.error(`Transaction ${transactionId} is already linked to subscription ${existing.id}`);
      throw new ApiException(API_ERROR_CODES.SUBSCRIPTION_TRANSACTION_ALREADY_LINKED);
    }

    return transaction;
  }

  private toResponseData(subscription: SubscriptionEntity) {
    return {
      id: subscription.id,
      userId: subscription.user.id,
      transactionId: subscription.transaction?.id,
      title: subscription.title,
      billingInterval: subscription.billingInterval,
      status: subscription.status,
      startDate: subscription.startDate,
      endDate: subscription.endDate,
      description: subscription.description,
    };
  }
}
