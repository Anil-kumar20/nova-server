const Blog = require("../models/Blog");

// PUBLIC — get published blogs
exports.getBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find({ status: "published" })
      .sort({ createdAt: -1 });
    res.json(blogs);
  } catch {
    res.status(500).json({ message: "Failed to fetch blogs" });
  }
};

// PUBLIC — get blog by slug
exports.getBlogBySlug = async (req, res) => {
  try {
    const blog = await Blog.findOne({ slug: req.params.slug });
    res.json(blog);
  } catch {
    res.status(500).json({ message: "Failed to fetch blog" });
  }
};

// CMS — create blog
exports.createBlog = async (req, res) => {
  try {
    const blog = await Blog.create({
      ...req.body,
      author: req.user.id,
    });
    res.status(201).json(blog);
  } catch (err) {
    res.status(500).json({ message: "Failed to create blog" });
  }
};

// CMS — update blog
exports.updateBlog = async (req, res) => {
  try {
    const blog = await Blog.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(blog);
  } catch {
    res.status(500).json({ message: "Failed to update blog" });
  }
};

// CMS — delete blog
exports.deleteBlog = async (req, res) => {
  try {
    await Blog.findByIdAndDelete(req.params.id);
    res.json({ message: "Blog deleted" });
  } catch {
    res.status(500).json({ message: "Failed to delete blog" });
  }
};
