const orderModel = require('../models/orderModel');
const productModel = require('../models/productModel');

exports.createOrder = async (req, res, next) => {
    try {
        const cartItems = req.body;

        if (!Array.isArray(cartItems) || cartItems.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Cart items are required',
            });
        }

        const status = 'pending';

        // Convert incoming cartItems into the enriched structure required by the order model
        const enrichedCartItems = cartItems.map((item) => {
            const product = item.product || {};
            const price = Number(product.price || 0);
            const quantity = Number(item.qty || 0);

            return {
                product: product._id,
                name: product.name,
                image: product.images?.[0]?.image,
                price,
                quantity,
                subtotal: price * quantity,
            };
        });

        const totalItems = enrichedCartItems.reduce(
            (sum, item) => sum + item.quantity,
            0
        );

        const amount = enrichedCartItems.reduce(
            (sum, item) => sum + item.subtotal,
            0
        );

        // Create order with enriched product details
        const order = await orderModel.create({
            cartItems: enrichedCartItems,
            totalItems,
            amount,
            status,
        });

        // Update stock sequentially (or use Promise.all)
        for (const item of cartItems) {
            const productDoc = await productModel.findById(item.product._id);
            if (!productDoc) continue;

            // Prevent negative stock
            productDoc.stock = Math.max(0, productDoc.stock - item.qty);
            await productDoc.save();
        }

        return res.json({ success: true, order });
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: err.message,
        });
    }
};


