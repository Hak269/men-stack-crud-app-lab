const express = require("express") //importing express package
const app = express() // creates a express application
const dotenv = require("dotenv").config() //this allows me to use my .env values in this file
const mongoose = require("mongoose")
const morgan = require('morgan')
const carRoutes = require('./controllers/car-routes')


app.use(express.static('public')) // my app will serve all static files from public folder
app.use(express.urlencoded({ extended: false }));
app.use(morgan('dev'))

async function conntentToDB(){
    try{
        // /database_name?
        await mongoose.connect(process.env.MONGODB_URL)
        console.log('Connection Successful')
    }
    catch(err){
        console.log('Error in Connection')
    }
}
conntentToDB()


// Routes go here


app.use('/cars', carRoutes)



app.listen(3000,()=>{
    console.log('App is working')
}) // Listen on Port 3000