import { DateTime } from 'luxon'
import { BaseModel, column, belongsTo, BelongsTo, hasMany, HasMany } from '@ioc:Adonis/Lucid/Orm'
import User from './User'
import OrderItem from './OrderItem'

export default class Order extends BaseModel {
  @column({ isPrimary: true })
  public id: number

  @column()
  public userId: number

  @column()
  public orderNumber: string

  @column()
  public status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'

  @column()
  public totalAmount: number

  @column()
  public shippingAddress: string

  @column()
  public billingAddress: string

  @column()
  public paymentMethod: string

  @column()
  public paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded'

  @column()
  public notes: string | null

  @column.dateTime({ autoCreate: true })
  public createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  public updatedAt: DateTime

  @belongsTo(() => User)
  public user: BelongsTo<typeof User>

  @hasMany(() => OrderItem)
  public orderItems: HasMany<typeof OrderItem>
}
