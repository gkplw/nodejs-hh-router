// routes/assignments.js
import express from "express";
import { assignments as assignmentsData } from "../data/assignments.js";
import { comments as commentsData } from "../data/comments.js";

let assignments = [...assignmentsData];
let comments = [...commentsData];

const router = express.Router();

// View all assignments
router.get("/", (req, res) => {
  return res.json({ data: assignments });
});

// View assignment by ID
router.get("/:id", (req, res) => {
  const assignmentId = +req.params.id;
  const found = assignments.find(a => a.id === assignmentId);

  if (!found) {
    return res.status(404).json({ message: `Assignment ${assignmentId} not found` });
  }

  return res.json({ data: found });
});

// Create assignment
router.post("/", (req, res) => {
  const newAssignment = req.body;
  const newId = assignments.length ? assignments[assignments.length - 1].id + 1 : 1;

  assignments.push({ id: newId, ...newAssignment });

  return res.json({ message: "New assignment has been created successfully" });
});

// Update assignment
router.put("/:id", (req, res) => {
  const assignmentId = +req.params.id;
  const updateData = req.body;

  const index = assignments.findIndex(a => a.id === assignmentId);
  if (index === -1) {
    return res.status(404).json({ message: `Assignment ${assignmentId} not found` });
  }

  assignments[index] = { id: assignmentId, ...updateData };
  return res.json({ message: `Assignment ${assignmentId} has been updated successfully` });
});

// Delete assignment
router.delete("/:id", (req, res) => {
  const assignmentId = +req.params.id;
  const exists = assignments.some(a => a.id === assignmentId);

  if (!exists) {
    return res.status(404).json({ message: `Assignment ${assignmentId} not found` });
  }

  assignments = assignments.filter(a => a.id !== assignmentId);

  return res.json({ message: `Assignment ${assignmentId} has been deleted successfully` });
});

// Get comments for assignment
router.get("/:id/comments", (req, res) => {
  const assignmentId = +req.params.id;
  const assignmentComments = comments.filter(c => c.assignmentId === assignmentId);

  return res.json({ data: assignmentComments });
});

// Add comment to assignment
router.post("/:id/comments", (req, res) => {
  const assignmentId = +req.params.id;
  const newComment = req.body;
  const newId = comments.length ? comments[comments.length - 1].id + 1 : 1;

  comments.push({ id: newId, assignmentId, ...newComment });

  return res.json({ message: `Comment added to assignment ${assignmentId}` });
});

// Delete comments for assignment
router.delete("/:id/comments", (req, res) => {
  const assignmentId = +req.params.id;
  const exists = comments.some(c => c.assignmentId === assignmentId);

  if (!exists) {
    return res.status(404).json({ message: `Comments for assignment ${assignmentId} not found` });
  }

  comments = comments.filter(c => c.assignmentId !== assignmentId);

  return res.json({ message: `Comments for assignment ${assignmentId} deleted.` });
});

export default router;
