const Message = require("../models/Message");

// PUBLIC — submit contact form
exports.createMessage = async (req, res) => {
  try {
    const msg = await Message.create(req.body);
    res.status(201).json({ message: "Message sent successfully" });
  } catch {
    res.status(500).json({ message: "Failed to send message" });
  }
};

// CMS — get all messages
exports.getMessages = async (req, res) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 });
    res.json(messages);
  } catch {
    res.status(500).json({ message: "Failed to fetch messages" });
  }
};

// CMS — mark as read
exports.markRead = async (req, res) => {
  try {
    const msg = await Message.findByIdAndUpdate(
      req.params.id,
      { isRead: true },
      { new: true }
    );
    res.json(msg);
  } catch {
    res.status(500).json({ message: "Failed to update message" });
  }
};

// CMS — delete
exports.deleteMessage = async (req, res) => {
  try {
    await Message.findByIdAndDelete(req.params.id);
    res.json({ message: "Message deleted" });
  } catch {
    res.status(500).json({ message: "Failed to delete message" });
  }
};
