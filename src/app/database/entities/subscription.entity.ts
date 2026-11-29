import { TABLE_NAMES } from '@constants';
import { SubscriptionIntervalENUM, SubscriptionStatusENUM } from '@enums';
import { ApplyDeletedFilter, PrimaryColumn } from '@database/common/decorators/index.js';
import { IdT } from '@database/common/types/id.type.js';
import { SubscriptionRepository } from '@database/repositories/subscription.repository.js';
import { EntityRepositoryType, type Rel } from '@mikro-orm/postgresql';
import { Entity, ManyToOne, OneToOne, Property, Unique } from '@mikro-orm/decorators/legacy';
import { TransactionEntity } from './transaction.entity.js';
import { UserEntity } from './user.entity.js';

@Entity({ tableName: TABLE_NAMES.SUBSCRIPTION, repository: () => SubscriptionRepository })
@ApplyDeletedFilter()
@Unique({
  properties: ['transaction'],
  where: { isDeleted: 0 },
})
export class SubscriptionEntity {
  [EntityRepositoryType]?: SubscriptionRepository;

  @PrimaryColumn()
  id!: number;

  @Property({ fieldName: 'Title', type: 'varchar', length: 150 })
  title!: string;

  @ManyToOne(() => UserEntity, { nullable: false, fieldName: 'UserId', index: true, type: IdT })
  user!: Rel<UserEntity>;

  @Property({ fieldName: 'BillingInterval', type: 'smallint', default: SubscriptionIntervalENUM.MONTHLY })
  billingInterval!: number;

  @Property({ fieldName: 'Status', type: 'smallint', default: SubscriptionStatusENUM.ACTIVE })
  status!: number;

  @Property({ fieldName: 'StartDate', type: 'timestamptz', onCreate: () => new Date(), defaultRaw: 'CURRENT_TIMESTAMP' })
  startDate!: Date;

  @Property({ fieldName: 'EndDate', type: 'timestamptz', nullable: true })
  endDate?: Date;

  @Property({ fieldName: 'Description', type: 'text', nullable: true })
  description?: string;

  @OneToOne(() => TransactionEntity, { nullable: true, fieldName: 'TransactionId', index: true, type: IdT, unique: false })
  transaction?: Rel<TransactionEntity>;


  @Property({ onCreate: () => new Date(), type: 'timestamptz', name: 'CreatedAt_UTC', defaultRaw: 'CURRENT_TIMESTAMP', nullable: true })
  createdAt?: Date;

  @Property({ name: 'CreatedBy', type: IdT, nullable: true, unsigned: true })
  createdBy?: number;

  @Property({
    onCreate: () => new Date(),
    onUpdate: () => new Date(),
    type: 'timestamptz',
    name: 'ModifiedAt_UTC',
    defaultRaw: 'CURRENT_TIMESTAMP',
    nullable: true,
  })
  modifiedAt?: Date;

  @Property({ name: 'ModifiedBy', type: IdT, nullable: true, unsigned: true })
  modifiedBy?: number;

  @Property({ fieldName: 'IsDeleted', type: 'smallint', default: 0 })
  isDeleted!: number;
}
