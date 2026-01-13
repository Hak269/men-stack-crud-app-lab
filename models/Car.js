const mongoose = require('mongoose')

const carsSchema = mongoose.Schema({
    name: { type: String},
    category: String,/* {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category'
    } */
    manufactureYear: Number,
    priceRange: String,
    carMake: {
        type: String
    }
})

const Car = mongoose.model('Car', carsSchema)

module.exports = Car