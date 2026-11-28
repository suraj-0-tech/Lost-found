const Claim = require("../models/Claim");
const Item = require("../models/Item");

// POST /api/claims  (a user claims a found item / offers to return a lost item)
exports.createClaim = async (req, res) => {
  try {
    const { itemId, message } = req.body;
    if (!itemId) return res.status(400).json({ message: "itemId is required" });
    if (message && String(message).length > 1000) {
      return res.status(400).json({ message: "Message must be at most 1000 characters" });
    }

    const item = await Item.findById(itemId);
    if (!item) return res.status(404).json({ message: "Item not found" });

    if (item.user.toString() === req.user._id.toString()) {
      return res.status(400).json({ message: "You cannot claim your own report" });
    }
    // Only items visible on the public board can be claimed
    if (item.approvalStatus !== "approved" || item.itemStatus !== "open") {
      return res.status(400).json({ message: "This item is not available for claims" });
    }

    const existing = await Claim.findOne({ item: itemId, claimedBy: req.user._id });
    if (existing) {
      return res.status(409).json({ message: "You have already sent a claim for this item" });
    }

    const claim = await Claim.create({
      item: itemId,
      claimedBy: req.user._id,
      message: message || "",
    });

    res.status(201).json({ claim });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ message: "You have already sent a claim for this item" });
    }
    res.status(500).json({ message: "Could not submit claim", error: err.message });
  }
};

// GET /api/claims/mine  (claims the logged-in user has made)
// The reporter's contact details are included only once the claim is approved.
exports.getMyClaims = async (req, res) => {
  try {
    const claims = await Claim.find({ claimedBy: req.user._id })
      .populate({ path: "item", populate: { path: "user", select: "name email phone" } })
      .sort({ createdAt: -1 });

    const result = claims
      .filter((c) => c.item) // skip claims whose item was deleted
      .map((c) => {
        const obj = c.toObject();
        if (c.claimStatus !== "approved" && obj.item.user) {
          obj.item.user = { _id: obj.item.user._id, name: obj.item.user.name };
        }
        return obj;
      });

    res.json({ count: result.length, claims: result });
  } catch (err) {
    res.status(500).json({ message: "Could not fetch your claims", error: err.message });
  }
};

// GET /api/claims/item/:itemId  (claims made against one of MY reported items)
exports.getClaimsForItem = async (req, res) => {
  try {
    const item = await Item.findById(req.params.itemId);
    if (!item) return res.status(404).json({ message: "Item not found" });

    if (item.user.toString() !== req.user._id.toString() && req.user.role !== "admin") {
      return res.status(403).json({ message: "Not authorized to view these claims" });
    }

    const claims = await Claim.find({ item: req.params.itemId })
      .populate("claimedBy", "name email phone")
      .sort({ createdAt: -1 });

    res.json({ count: claims.length, claims: claims.filter((c) => c.claimedBy) });
  } catch (err) {
    res.status(500).json({ message: "Could not fetch claims", error: err.message });
  }
};

// PATCH /api/claims/:id  (item owner approves/rejects a claim on their item)
exports.respondToClaim = async (req, res) => {
  try {
    const { claimStatus } = req.body;
    if (!["approved", "rejected"].includes(claimStatus)) {
      return res.status(400).json({ message: "claimStatus must be 'approved' or 'rejected'" });
    }

    const claim = await Claim.findById(req.params.id).populate("item");
    if (!claim) return res.status(404).json({ message: "Claim not found" });
    if (!claim.item) return res.status(404).json({ message: "The item for this claim no longer exists" });

    if (claim.item.user.toString() !== req.user._id.toString() && req.user.role !== "admin") {
      return res.status(403).json({ message: "Not authorized to respond to this claim" });
    }
    if (claim.claimStatus !== "pending") {
      return res.status(400).json({ message: `This claim was already ${claim.claimStatus}` });
    }
    if (claimStatus === "approved" && claim.item.itemStatus === "claimed") {
      return res.status(400).json({ message: "This item has already been resolved" });
    }

    claim.claimStatus = claimStatus;
    await claim.save();

    if (claimStatus === "approved") {
      await Item.findByIdAndUpdate(claim.item._id, { itemStatus: "claimed" });
      // Only one claim can win: reject every other pending claim on this item
      await Claim.updateMany(
        { item: claim.item._id, _id: { $ne: claim._id }, claimStatus: "pending" },
        { claimStatus: "rejected" }
      );
    }

    res.json({ claim });
  } catch (err) {
    res.status(500).json({ message: "Could not update claim", error: err.message });
  }
};
