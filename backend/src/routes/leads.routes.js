import { Router } from "express";
import { body } from "express-validator";
import { addCall, createLead, deleteLead, listLeads, updateLead } from "../controllers/leads.controller.js";
import { authenticate } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";

export const leadsRoutes = Router();

leadsRoutes.use(authenticate);
leadsRoutes.get("/", listLeads);
leadsRoutes.post("/", [
  body("fullName").notEmpty().withMessage("Full name is required"),
  body("phone").notEmpty().withMessage("Phone is required"),
  body("city").notEmpty().withMessage("City is required"),
  validate
], createLead);
leadsRoutes.patch("/:id", updateLead);
leadsRoutes.delete("/:id", deleteLead);
leadsRoutes.post("/:id/calls", addCall);
