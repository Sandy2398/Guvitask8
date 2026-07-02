// 1. Find all the information about each products
db.products.find()

// 2. Find the product price between 400 and 800
db.products.find({
    product_price: { $gte: 400, $lte: 800 }
})

// 3. Find the product price not between 400 and 600
db.products.find({
    $or: [
        { product_price: { $lt: 400 } },
        { product_price: { $gt: 600 } }
    ]
})

// 4. List the first four products greater than 500
db.products.find({
    product_price: { $gt: 500 }
}).limit(4)

// 5. Find the product name and product material
db.products.find(
    {},
    {
        _id: 0,
        product_name: 1,
        product_material: 1
    }
)

// 6. Find the product with row id 10
db.products.find({
    id: "10"
})

// 7. Find only the product name and product material
db.products.find(
    {},
    {
        _id: 0,
        product_name: 1,
        product_material: 1
    }
)

// 8. Find all products with material Soft
db.products.find({
    product_material: "Soft"
})

// 9. Find products with color Indigo and price 492
db.products.find({
    product_color: "Indigo",
    product_price: 492
})

// 10. Delete products with price 28
db.products.deleteMany({
    product_price: 28
})