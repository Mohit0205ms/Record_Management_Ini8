const express = require('express');
const route = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const Document = require('../models/Document');

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const baseName = path.parse(file.originalname).name;
    console.log("file we are trying to save: ",baseName);
    cb(null, baseName + '_' + uniqueSuffix + path.extname(file.originalname));
  }
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = /pdf/;
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = allowedTypes.test(file.mimetype);

  if (mimetype && extname) {
    return cb(null, true);
  }else {
    cb(new Error('Only pdf files are allowed!'));
  }
};

const upload = multer({
  storage: storage,
  limits: {fileSize: 5 * 1024 * 1024},
  fileFilter: fileFilter
});

route.post('/upload', upload.single('file'), async(req, res) => {
  try{
    if (!req.file) {
      return res.status(400).json({error: "No file uploaded"});
    }

    const document = await Document.create({
      filename: req.file.filename,
      size: req.file.size
    });

    res.status(200).json({
      message: 'File uploaded successfully',
      document: document
    });
  }catch (error){
    res.status(500).json({error: error.message});
  }
});

route.get('/', async(req,res) => {
  try{
    const documents = await Document.findAll();
    res.json(documents);
  }catch(error) {
    res.status(500).json({error: error.message});
  }
})

route.get("/:id", async(req, res) => {
  try{
    const document = await Document.findById(req.params.id);
    if (!document) {
      return res.status(404).json({error: 'Document not found'});
    }
    const filePath = path.join(__dirname, "..", "uploads", document.filename);
    // res.json(document);
    return res.download(filePath, document.filename, (err) => {
      if (err) {
        console.log("Download error: ", err);
        return res.status(500).json({ message: "Error downloading file" });
      }
    });
  }catch(error) {
    res.status(500).json({ error: error.message });
  }
})

route.delete("/:id", async(req,res) => {
  try{
    const data = await Document.findById(req.params.id);
    const filePath = path.join(__dirname, "..", "uploads", data.filename);
    fs.unlink(filePath, (err) => {
      if (err) {
        console.error("File deletion error:", err);
      } else {
        console.log("File deleted:", data.filename);
      }
    });
    const document = await Document.delete(req.params.id);
    if (!document) {
      return res.status(404).json({error: 'Document not found'});
    }
    res.json({ message: 'Document deleted successfully' });
  }catch(error) {
    res.status(500).json({error: error.message});
  }
});

module.exports = route;
