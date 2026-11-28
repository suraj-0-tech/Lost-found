const express = require("express");
const router = express.Router();
const {
  createItem,
  getItems,
  getMyItems,
  getItemById,
  updateItem,
  deleteItem,
  markClaimed,
} = require("../controllers/itemController");
const { protect } = require("../middleware/auth");
const upload = require("../middleware/upload");
const validateObjectId = require("../middleware/validateObjectId");

// Browsing requires login (reporter contact details are never exposed here)
router.get("/", protect, getItems);
router.get("/mine", protect, getMyItems);
router.get("/:id", protect, validateObjectId("id"), getItemById);

router.post("/", protect, upload.single("image"), createItem);
router.patch("/:id", protect, validateObjectId("id"), upload.single("image"), updateItem);
router.delete("/:id", protect, validateObjectId("id"), deleteItem);
router.patch("/:id/claim", protect, validateObjectId("id"), markClaimed);

module.exports = router;
