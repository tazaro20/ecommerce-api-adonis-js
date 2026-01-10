import { DateTime } from 'luxon'
import { BaseModel, column, belongsTo, BelongsTo, hasMany, HasMany } from '@ioc:Adonis/Lucid/Orm'
import Category from './Category'
import OrderItem from './OrderItem'

export default class Product extends BaseModel {
  @column({ isPrimary: true })
  public id: number

  @column()
  public categoryId: number

  @column()
  public name: string

  @column()
  public slug: string

  @column()
  public description: string

  @column()
  public price: number

  @column()
  public compareAtPrice: number | null

  @column()
  public stock: number

  @column()
  public sku: string

  @column()
  public images: string[]

  @column()
  public isActive: boolean

  @column()
  public isFeatured: boolean

  @column.dateTime({ autoCreate: true })
  public createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  public updatedAt: DateTime

  @belongsTo(() => Category)
  public category: BelongsTo<typeof Category>

  @hasMany(() => OrderItem)
  public orderItems: HasMany<typeof OrderItem>
}
