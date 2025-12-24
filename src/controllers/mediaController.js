const multer = require('multer');
const path = require('path');
const fs = require('fs');
const Media = require('../models/Media');

const uploadsDir = path.join(__dirname, '..', '..', 'uploads');
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir);

const storage = multer.diskStorage({
  destination: function (req, file, cb) { cb(null, uploadsDir); },
  filename: function (req, file, cb) {
    const name = Date.now() + '-' + file.originalname.replace(/\s+/g, '-');
    cb(null, name);
  }
});
const upload = multer({ storage });

exports.upload = [
  upload.single('file'),
  async (req, res, next) => {
    try {
      const file = req.file;
      const url = `${req.protocol}://${req.get('host')}/uploads/${file.filename}`;
      const media = await Media.create({
        filename: file.filename,
        url,
        mimeType: file.mimetype,
        size: file.size,
        uploadedBy: req.user.id
      });
      res.json(media);
    } catch (err) { next(err); }
  }
];

exports.list = async (req, res, next) => {
  try {
    const items = await Media.find().sort({ createdAt: -1 }).limit(200);
    res.json(items);
  } catch (err) { next(err); }
};
