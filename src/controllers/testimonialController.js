const Testimonial = require("../models/Testimonial");

// PUBLIC — get testimonials
exports.getTestimonials = async (req, res) => {
  try {
    const data = await Testimonial.find({ status: "published" })
      .sort({ order: 1, createdAt: -1 });
    res.json(data);
  } catch {
    res.status(500).json({ message: "Failed to fetch testimonials" });
  }
};

// CMS — create
exports.createTestimonial = async (req, res) => {
  try {
    const t = await Testimonial.create(req.body);
    res.status(201).json(t);
  } catch {
    res.status(500).json({ message: "Failed to create testimonial" });
  }
};

// CMS — update
exports.updateTestimonial = async (req, res) => {
  try {
    const t = await Testimonial.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(t);
  } catch {
    res.status(500).json({ message: "Failed to update testimonial" });
  }
};

// CMS — delete
exports.deleteTestimonial = async (req, res) => {
  try {
    await Testimonial.findByIdAndDelete(req.params.id);
    res.json({ message: "Testimonial deleted" });
  } catch {
    res.status(500).json({ message: "Failed to delete testimonial" });
  }
};
