
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

const activitySchema = new mongoose.Schema({
  action: { type: String, required: true },
  date: { type: Date, default: Date.now }
}, { _id: false });

const jobSchema = new mongoose.Schema({
  company: { type: String, required: true, trim: true },
  role: { type: String, required: true, trim: true },
  status: {
    type: String,
    enum: ['Applied', 'Interview', 'Selected', 'Rejected'],
    default: 'Applied'
  },
  appliedDate: { type: Date, default: Date.now },
  interviewDate: { type: Date, default: null },
  notes: { type: String, default: '', trim: true },
  location: { type: String, default: '', trim: true },
  salary: { type: String, default: '', trim: true },
  jobLink: { type: String, default: '', trim: true },
  employmentType: {
    type: String,
    enum: ['', 'Full-time', 'Part-time', 'Internship', 'Contract'],
    default: ''
  },
  activity: {
    type: [activitySchema],
    default: []
  }
}, { timestamps: true });

const Job = mongoose.model('Job', jobSchema);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Trackly API is running' });
});

app.get('/api/jobs', async (req, res) => {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 });
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ message: 'Could not fetch applications.' });
  }
});

app.post('/api/jobs', async (req, res) => {
  try {
    const {
      company, role, status, appliedDate, interviewDate,
      notes, location, salary, jobLink, employmentType
    } = req.body;

    if (!company?.trim() || !role?.trim()) {
      return res.status(400).json({
        message: 'Company and role are required.'
      });
    }

    const job = await Job.create({
      company: company.trim(),
      role: role.trim(),
      status: status || 'Applied',
      appliedDate: appliedDate || Date.now(),
      interviewDate: interviewDate || null,
      notes: notes || '',
      location: location || '',
      salary: salary || '',
      jobLink: jobLink || '',
      employmentType: employmentType || '',
      activity: [{ action: 'Application created' }]
    });

    res.status(201).json(job);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

app.patch('/api/jobs/:id', async (req, res) => {
  try {
    const allowedFields = [
      'company', 'role', 'status', 'appliedDate', 'interviewDate',
      'notes', 'location', 'salary', 'jobLink', 'employmentType'
    ];

    const updates = {};

    for (const field of allowedFields) {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) {
        updates[field] = req.body[field];
      }
    }

    if (updates.company !== undefined && !updates.company.trim()) {
      return res.status(400).json({ message: 'Company is required.' });
    }

    if (updates.role !== undefined && !updates.role.trim()) {
      return res.status(400).json({ message: 'Role is required.' });
    }

    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({ message: 'Application not found.' });
    }

    const activity = [];

    if (updates.status && updates.status !== job.status) {
      activity.push({ action: `Status changed from ${job.status} to ${updates.status}` });
    }

    if (
      updates.interviewDate !== undefined &&
      String(updates.interviewDate || '') !==
      (job.interviewDate ? job.interviewDate.toISOString().split('T')[0] : '')
    ) {
      activity.push({
        action: updates.interviewDate
          ? `Interview scheduled for ${updates.interviewDate}`
          : 'Interview date removed'
      });
    }

    if (updates.company && updates.company !== job.company) {
      activity.push({ action: `Company updated to ${updates.company}` });
    }

    if (updates.role && updates.role !== job.role) {
      activity.push({ action: `Role updated to ${updates.role}` });
    }

    Object.assign(job, updates);

    if (activity.length) {
      job.activity.push(...activity);
    }

    await job.save();

    res.json(job);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

app.delete('/api/jobs/:id', async (req, res) => {
  try {
    const job = await Job.findByIdAndDelete(req.params.id);

    if (!job) {
      return res.status(404).json({ message: 'Application not found.' });
    }

    res.json({ message: 'Application deleted successfully.' });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.log('Database Error:', err.message));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
