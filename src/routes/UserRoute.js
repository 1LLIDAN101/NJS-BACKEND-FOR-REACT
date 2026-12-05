import { Router } from "express";
import userController from "../controllers/userController.js";
import auth from "../middleware/auth.js";

const userRouter = Router()

userRouter.post("/registration", userController.register)
userRouter.post("/login", userController.login)

export default userRouter
