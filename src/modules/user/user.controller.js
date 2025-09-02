import { Router } from "express"
import {  getProfile, signIn, signUp } from "./user.service.js"
import { validation } from "../../middleWare/validation.js"
import { signInSchema, signUpSchema } from "./user.validation.js"
import { authentication } from "../../middleWare/auth.js"

const userRouter = Router()
userRouter.post("/signUp", validation(signUpSchema),signUp)
userRouter.post("/signIn", validation(signInSchema), signIn)
userRouter.get("/profile", authentication, getProfile)
export default userRouter