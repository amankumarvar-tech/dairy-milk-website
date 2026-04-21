const express = require("express");
const router = express.Router();
const {
  submitContact,
  getAllContacts,
  updateContactStatus,
} = require("../controllers/contactController");
const { protect, adminOnly } = require("../middleware/authMiddleware");

router.post("/",      submitContact);
router.get("/",       protect, adminOnly, getAllContacts);
router.put("/:id",    protect, adminOnly, updateContactStatus);

module.exports = router;
