import express from "express";

const userRouter = express.Router();
import { verifyToken } from "../middleware/verifyToken.js";

// controller import
import {
  getUser,
  getUserById,
  register,
  updateUser,
  login,
  deleteUser,
  logout,
  me,
} from "../controller/user.js";

userRouter.post("/login", login);
userRouter.delete("/logout", logout);

// controller crud
userRouter.get("/users", getUser);
userRouter.get("/me", me);
userRouter.get("/users/:id", getUserById);
userRouter.post("/register", register);
userRouter.patch("/users/:id", verifyToken, updateUser);
userRouter.delete("/users/:id", deleteUser);

export default userRouter;
