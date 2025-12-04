import express from "express";
import UserController from "../userController.js";

const router = express.Router();

router.post("/register", UserController.register);

export default router;
