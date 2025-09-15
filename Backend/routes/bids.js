const express = require("express");
const {
  getBids,
  getBid,
  createBid,
  updateBid,
  deleteBid,
  getProjectBids,
  getMyBids,
  acceptBid,
  rejectBid,
} = require("../controllers/bids");
const { auth, freelancer, client } = require("../middleware/auth");

const router = express.Router();

// Protected routes
router.use(auth);

router.get("/my-bids", freelancer, getMyBids);
router.get("/project/:projectId", getProjectBids);

// Freelancer routes
router.post("/", freelancer, createBid);
router
  .route("/:id")
  .get(getBid)
  .put(freelancer, updateBid)
  .delete(freelancer, deleteBid);

// Client routes
router.put("/:id/accept", client, acceptBid);
router.put("/:id/reject", client, rejectBid);

module.exports = router;
