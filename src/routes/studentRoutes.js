import express from "express";
import { Student } from "../models/Student.js";

const router = express.Router();

/**
 * @swagger
 * /api/students:
 *   post:
 *     summary: Create a new student
 *     tags: [Students]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - class
 *             properties:
 *               name:
 *                 type: string (required)
 *                 example: Jane Doe
 *               email:
 *                 type: string (required)
 *                 example: jane@example.com
 *               class:
 *                 type: string (required)
 *                 example: SS1A
 *               age:
 *                 type: number
 *                 example: 16
 *     responses:
 *       201:
 *         description: Student created successfully
 *       400:
 *         description: Validation or request error
 */
// Create
router.post("/", async (req, res) => {
  try {
    const created = await Student.create(req.body);
    res.status(201).json(created);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

/**
 * @swagger
 * /api/students:
 *   get:
 *     summary: Get all students
 *     tags: [Students]
 *     responses:
 *       200:
 *         description: List of students sorted by newest first
 *       500:
 *         description: Server error
 */
// Read all
router.get("/", async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.json(students);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * @swagger
 * /api/students/{id}:
 *   get:
 *     summary: Get a single student by ID
 *     tags: [Students]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB Student ID
 *     responses:
 *       200:
 *         description: Student details
 *       400:
 *         description: Invalid ID format
 *       404:
 *         description: Student not found
 */
// Read single by ID
router.get("/:id", async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ error: "Student not found" });
    res.json(student);
  } catch (error) {
    res.status(400).json({ error: "Invalid ID or request" });
  }
});

/**
 * @swagger
 * /api/students/{id}:
 *   put:
 *     summary: Update a student by ID
 *     tags: [Students]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB Student ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: Jane Updated
 *               email:
 *                 type: string
 *                 example: jane.updated@example.com
 *     responses:
 *       200:
 *         description: Updated student record
 *       400:
 *         description: Validation error or invalid ID
 *       404:
 *         description: Student not found
 */
// Update by ID
router.put("/:id", async (req, res) => {
  try {
    const updated = await Student.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updated) return res.status(404).json({ error: "Student not found" });
    res.json(updated);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

/**
 * @swagger
 * /api/students/{id}:
 *   delete:
 *     summary: Delete a student by ID
 *     tags: [Students]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB Student ID
 *     responses:
 *       200:
 *         description: Student deleted
 *       400:
 *         description: Invalid ID format
 *       404:
 *         description: Student not found
 */
// Delete by ID
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Student.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Student not found" });
    res.json({ message: "Student deleted" });
  } catch (error) {
    res.status(400).json({ error: "Invalid ID or request" });
  }
});

export default router;
