const express =require('express')
const  connectDB = require('./src/config/DB.js')
const routes = require('./src/routes')
const profilerouter = require('./src/routes/profile.js')
const cookieParser = require('cookie-parser')

const app=express()
app.use(express.json())
app.use(cookieParser()) //

app.use('/',routes)
app.use('/',profilerouter)
app.use('/',requestRouter)
app.use('/',userRouter)


connectDB().then(()=>{
    console.log("Mongoose connected")
    app.listen(5000,()=>{
    console.log("started on 5000")
})
}).catch((e)=>{
    console.log(e)
})



