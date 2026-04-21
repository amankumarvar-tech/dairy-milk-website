const Contact = require("../models/Contact");

// @desc   Submit Contact Form
// @route  POST /api/contact
// @access Public
exports.submitContact = async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: "Name, email, subject aur message required hain",
      });
    }

    const contact = await Contact.create({ name, email, phone, subject, message });

    res.status(201).json({
      success: true,
      message: "Message bhej diya! Hum jaldi reply karenge.",
      contact,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc   Get All Contact Messages (Admin)
// @route  GET /api/contact
// @access Private/Admin
exports.getAllContacts = async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json({ success: true, count: contacts.length, contacts });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc   Update Contact Status (Admin)
// @route  PUT /api/contact/:id
// @access Private/Admin
exports.updateContactStatus = async (req, res) => {
  try {
    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    res.json({ success: true, message: "Status update ho gaya!", contact });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
