const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema(
    {
        cartItems: {
            type: Array,
            default: [],
        },
        totalItems: {
            type: Number,
            default: 0,
        },
        amount: {
            type: Number,
            default: 0,
        },
        status: {
            type: String,
            default: 'pending',
        },
    },
    { timestamps: true }
);

const OrderModel = mongoose.model('Order', orderSchema);

module.exports = OrderModel;
