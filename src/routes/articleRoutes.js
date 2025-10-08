const express = require("express");
const router = express.Router();
const { createArticle, getArticles, deleteArticle } = require("../controller/articleController");
const { authenticateJWT, authorizeRoles } = require("../middlewares/authMiddleware");

router.post("/", authenticateJWT, createArticle);
router.get("/", getArticles);
router.delete("/:id", authenticateJWT, authorizeRoles("admin"), deleteArticle);

module.exports = router;
