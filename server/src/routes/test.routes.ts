import express from "express";

import { protect } from "../middleware/auth.middleware";
import { authorizeRoles } from "../middleware/role.middleware";

const router = express.Router();

router.get(
  "/admin",
  protect,
  authorizeRoles("admin"),
  (req, res) => {
    res.json({
      message: "Welcome Admin",
      user: req.user,
    });
  }
);

router.get(
  "/sales",
  protect,
  authorizeRoles("admin", "sales"),
  (req, res) => {
    res.json({
      message: "Welcome Sales User",
      user: req.user,
    });
  }
);

export default router;