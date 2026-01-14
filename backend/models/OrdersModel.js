const {ordersSchema} = require('../schemas/OrdersSchema');
const mongoose = require('mongoose');

const order = mongoose.model('order', ordersSchema);

module.exports = {order};