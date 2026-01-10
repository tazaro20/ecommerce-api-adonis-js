import BaseSchema from '@ioc:Adonis/Lucid/Schema'

export default class extends BaseSchema {
  protected tableName = 'products'

  public async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').primary()
      table.integer('category_id').unsigned().references('id').inTable('categories').onDelete('SET NULL')
      table.string('name', 255).notNullable()
      table.string('slug', 255).notNullable().unique()
      table.text('description').notNullable()
      table.decimal('price', 10, 2).notNullable()
      table.decimal('compare_at_price', 10, 2).nullable()
      table.integer('stock').defaultTo(0)
      table.string('sku', 100).unique().notNullable()
      table.json('images').nullable()
      table.boolean('is_active').defaultTo(true)
      table.boolean('is_featured').defaultTo(false)

      table.timestamp('created_at', { useTz: true }).notNullable()
      table.timestamp('updated_at', { useTz: true }).notNullable()
    })
  }

  public async down() {
    this.schema.dropTable(this.tableName)
  }
}
