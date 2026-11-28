const express = require("express");
const router = express.Router();
const {
  getAllItems,
  approveItem,
  rejectItem,
  removeItem,
  getAllUsers,
  toggleBlockUser,
  deleteUser,
  getStats,
} = require("../controllers/adminController");
const { protect, adminOnly } = require("../middleware/auth");
const validateObjectId = require("../middleware/validateObjectId");

// Every route below requires a logged-in admin
router.use(protect, adminOnly);

router.get("/items", getAllItems);
router.patch("/items/:id/approve", validateObjectId("id"), approveItem);
router.patch("/items/:id/reject", validateObjectId("id"), rejectItem);
router.delete("/items/:id", validateObjectId("id"), removeItem);

router.get("/users", getAllUsers);
router.patch("/users/:id/block", validateObjectId("id"), toggleBlockUser);
router.delete("/users/:id", validateObjectId("id"), deleteUser);

router.get("/stats", getStats);

module.exports = router;
