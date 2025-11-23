import express from "express"
import {Signup} from '../controller/user.controller.js'

const router = express.Router();

router.post('/', Signup )


export default router;