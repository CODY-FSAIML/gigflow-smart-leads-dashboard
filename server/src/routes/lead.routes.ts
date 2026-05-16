import express from "express";

import {
  createLead,
  deleteLead,
  getLeadById,
  getLeads,
  updateLead,
} from "../controllers/lead.controller";

import { protect } from "../middleware/auth.middleware";
import { authorizeRoles } from "../middleware/role.middleware";

const router = express.Router();

router.post("/", protect, authorizeRoles("admin"), createLead);

router.get("/", protect, getLeads);

router.get("/:id", protect, getLeadById);

router.put("/:id", protect, authorizeRoles("admin", "sales"), updateLead);

router.delete("/:id", protect, authorizeRoles("admin"), deleteLead);

export default router;
