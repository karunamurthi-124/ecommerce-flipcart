const ProductModel = require('../models/productModel');


//Get Products ApI - /api/v1await/products
exports.getProducts = async (req, res, next) => {
    let query = req.query.keyword ? {
        name: {
            $regex: req.query.keyword,
            $options: 'i'
        }
    } : {}
    const products = await ProductModel.find(query);


    res.json({
        success: true,
        products
    })
}
//Get SingleProduct ApI - /api/v1/products
exports.getSingleProduct = async (req, res, next) => {
    try {
        const product = await ProductModel.findById(req.params.id);
        res.json({
            success: true,
            product
        })
    } catch (error) {
        res.json({
            success: false,
            message: error.message
        })

    }
}