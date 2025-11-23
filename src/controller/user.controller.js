// IMPORT USER 
import { User } from '../models/user.model.js'

const Signup = async(req, res)=>{
  try {
    
    if (!req.body) {
      return res.status(400).json({message: "Request body is required"})
    }
    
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
  } catch (error) {
    return res.status(500).json({message: "Server error", error: error.message})
  }
}

export { Signup }