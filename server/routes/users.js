var express = require('express');
var router = express.Router();
var mongoose = require('mongoose');

// Student schema and model
var studentSchema = new mongoose.Schema({
  name: String,
  age: Number,
  major: String
});
var Student = mongoose.model('Student', studentSchema, 'students');

/* GET users listing. */
router.get('/', function(req, res, next) {
  res.send('respond with a resource');
});

router.get('/students', async function(req, res, next) {
  try {
    const students = await Student.find({});
    res.json(students);
  } catch (err) {
    next(err);
  }
});

// CREATE a new student
router.post('/students', async function(req, res, next) {
  try {
    const student = new Student(req.body);
    await student.save();
    res.status(201).json(student);
  } catch (err) {
    next(err);
  }
});

// UPDATE a student by ID
router.put('/students/:id', async function(req, res, next) {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!student) return res.status(404).json({ error: 'Student not found' });
    res.json(student);
  } catch (err) {
    next(err);
  }
});

// DELETE a student by ID
router.delete('/students/:id', async function(req, res, next) {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) return res.status(404).json({ error: 'Student not found' });
    res.json({ message: 'Student deleted' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
