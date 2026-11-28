const express = require("express");
const router = express.Router();
const {
  createClaim,
  getMyClaims,
  getClaimsForItem,
  respondToClaim,
} = require("../controllers/claimController");
const { protect } = require("../middleware/auth");
const validateObjectId = require("../middleware/validateObjectId");

router.post("/", protect, createClaim);
router.get("/mine", protect, getMyClaims);
router.get("/item/:itemId", protect, validateObjectId("itemId"), getClaimsForItem);
router.patch("/:id", protect, validateObjectId("id"), respondToClaim);

module.exports = router;
