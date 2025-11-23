// IMPORT USER 
import { User } from '../models/user.model.js'

const Signup = async(req, res)=>{
  const {name, email, password} = req.body;
  if(!name || !email || !password){
    return res.status(400).json({message:"name, email and password are required"})
  }

  const newUser = await User.create({
    name, 
    email, 
    password, 
  })

   return res.status(201).json({
      message: "User successfully created",
      newUser:{
        id: newUser._id,
        name, 
        email
      }
    });

}

export { Signup }