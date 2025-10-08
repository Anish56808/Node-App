const express = require("express");
const router = express.Router();
const { getAllUsers } = require("../controller/userController");
const { authenticateJWT, authorizeRoles } = require("../middlewares/authMiddleware");

router.get("/", authenticateJWT, authorizeRoles("admin"), getAllUsers);

module.exports = router;
