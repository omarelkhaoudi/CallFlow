import { Router } from "express";
import { body } from "express-validator";
import { createUser, listUsers, updateUser } from "../controllers/users.controller.js";
import { authenticate, authorize } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";

export const usersRoutes = Router();

usersRoutes.use(authenticate);
usersRoutes.get("/", authorize("ADMIN", "MANAGER"), listUsers);
usersRoutes.post("/", authorize("ADMIN", "MANAGER"), [
  body("name").notEmpty().withMessage("Name is required"),
  body("email").isEmail().withMessage("Valid email is required"),
  validate
], createUser);
usersRoutes.patch("/:id", authorize("ADMIN", "MANAGER"), updateUser);
