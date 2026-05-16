import express from "express";

import { getUsers, promoteUser } from "../controllers/user.controller";
import { protect } from "../middleware/auth.middleware";
import { authorizeRoles } from "../middleware/role.middleware";

const router = express.Router();

router.get("/", protect, authorizeRoles("admin"), getUsers);

router.patch("/:id/promote", protect, authorizeRoles("admin"), promoteUser);

export default router;
