const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;
const UPLOAD_BASE = path.join(__dirname);
const MOVIE_DIR = path.join(UPLOAD_BASE, 'movies');
const SERIES_DIR = path.join(UPLOAD_BASE, 'series');

const ensureFolder = (folderPath) => {
  if (!fs.existsSync(folderPath)) {
    fs.mkdirSync(folderPath, { recursive: true });
    console.log(`Created folder: ${folderPath}`);
  }
};

ensureFolder(MOVIE_DIR);
ensureFolder(SERIES_DIR);

app.use(express.static(path.join(__dirname, 'public')));

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadType = req.body.uploadType;
    const target = uploadType === 'series' ? SERIES_DIR : MOVIE_DIR;
    cb(null, target);
  },
  filename: (req, file, cb) => {
    cb(null, file.originalname);
  }
});

const upload = multer({ storage });

app.post('/upload', upload.array('files', 50), (req, res) => {
  const uploadType = req.body.uploadType;
  if (!uploadType || !['movie', 'series'].includes(uploadType)) {
    return res.status(400).json({ ok: false, message: 'Upload type is required.' });
  }

  if (!req.files || req.files.length === 0) {
    return res.status(400).json({ ok: false, message: 'No files were uploaded.' });
  }

  return res.json({
    ok: true,
    message: `${req.files.length} file(s) uploaded to ${uploadType === 'series' ? 'series' : 'movies'}.`,
    files: req.files.map(file => ({ originalName: file.originalname, savedTo: file.path }))
  });
});

app.use((req, res) => {
  res.status(404).send('Not found');
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Upload server running on http://0.0.0.0:${PORT}`);
  console.log('Use this address from other devices on the same network.');
});
