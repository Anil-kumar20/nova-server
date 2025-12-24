const Post = require('../models/Post');
const slugify = require('slugify');

exports.list = async (req, res, next) => {
  try {
    const { status } = req.query;
    const filter = {};
    if (status) filter.status = status;
    const posts = await Post.find(filter).sort({ createdAt: -1 }).limit(200);
    res.json(posts);
  } catch (err) { next(err); }
};

exports.getBySlug = async (req, res, next) => {
  try {
    const post = await Post.findOne({ slug: req.params.slug });
    if (!post) return res.status(404).json({ message: 'Not found' });
    res.json(post);
  } catch (err) { next(err); }
};

exports.create = async (req, res, next) => {
  try {
    const { title, content, excerpt, tags, status, coverImage } = req.body;
    const slugBase = slugify(title, { lower: true, strict: true });
    let slug = slugBase;
    const exists = await Post.findOne({ slug });
    if (exists) slug = `${slugBase}-${Date.now().toString().slice(-4)}`;
    const post = new Post({
      title, slug, content, excerpt, tags, status, coverImage,
      author: req.user.id
    });
    await post.save();
    res.json(post);
  } catch (err) { next(err); }
};

exports.update = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Not found' });
    Object.assign(post, req.body, { updatedAt: new Date() });
    await post.save();
    res.json(post);
  } catch (err) { next(err); }
};

exports.delete = async (req, res, next) => {
  try {
    await Post.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) { next(err); }
};
