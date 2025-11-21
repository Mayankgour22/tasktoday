const express = require("express")
const route = express.Router()
const userController = require("../controllers/userController")
route.get( "/userinfo" ,  userController.user)
module.exports = route