const router = require('express').Router()
const Car = require('../models/Car')
const Category = require('../models/Category')


router.get('/', async(req,res)=>{
    const cars = await Car.find().populate('category')
    res.render('./cars.ejs', {cars: cars})
})


router.get('/create', async(req,res)=>{
    const Categories = await Category.find()
    res.render('./newCar.ejs', {Categories: Categories})
})

router.post('/create', async(req,res)=>{
    const createCar = await Car.create(req.body)
    res.redirect('/cars')
})

router.get('/:id', async(req,res)=>{
    const car = await Car.findById(req.params.id).populate('category')
    res.render('./car.ejs', {car: car})
})

router.get('/:id/edit', async(req,res)=>{
    const car = await Car.findById(req.params.id).populate('category')
    res.render('./EditCar.ejs', {car: car})
})

router.post('/:id/edit', async(req,res)=>{
    const car = await Car.findByIdAndUpdate(req.params.id, {priceRange: req.body.priceRange})
    console.log(req.body)
    res.redirect('/cars')
})

router.post('/:id/delete', async(req,res)=>{
    const car = await Car.findByIdAndDelete(req.params.id)
    res.redirect('/cars')
})

module.exports = router