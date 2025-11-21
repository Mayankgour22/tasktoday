const express = require("express")
const cors = require("cors")
const mongoose = require("mongoose")
const dotenv = require("dotenv")
const app = express()

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extended:true}))
dotenv.config()
mongoose.connect("mongodb://localhost:27017/codetask").then(
    ()=>{
        console.log("db connected")
    }
)
const authRoute = require("./routes/authRoutes")
const userRoute = require("./routes/userRoutes")
app.use("/api/auth", authRoute )
app.use("/api/user", userRoute )
app.listen(5000 , ()=>{
    console.log("server run on 5000 port")
})