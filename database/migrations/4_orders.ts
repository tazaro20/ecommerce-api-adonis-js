import BaseSchema from '@ioc:Adonis/Lucid/Schema'

export default class extends BaseSchema {
  protected tableName = 'orders'

  public async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').primary()
      table.integer('user_id').unsigned().references('id').inTable('users').onDelete('CASCADE')
      table.string('order_number', 50).unique().notNullable()
      table.enum('status', ['pending', 'processing', 'shipped', 'delivered', 'cancelled']).defaultTo('pending')
      table.decimal('total_amount', 10, 2).notNullable()
      table.text('shipping_address').notNullable()
      table.text('billing_address').notNullable()
      table.string('payment_method', 50).notNullable()
      table.enum('payment_status', ['pending', 'paid', 'failed', 'refunded']).defaultTo('pending')
      table.text('notes').nullable()

      table.timestamp('created_at', { useTz: true }).notNullable()
      table.timestamp('updated_at', { useTz: true }).notNullable()
    })
  }

  public async down() {
    this.schema.dropTable(this.tableName)
  }
}
