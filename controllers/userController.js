const userModel = require("../models/user")
const user = async(req,res)=>{
  const users = await userModel.find()
 res.send(users)
}
module.exports={
    user
}