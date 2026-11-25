import express from "express";
import {Guardian} from "../models/Guardian.js";

const router = express.Router();

/**
 * @swagger
 * /api/guardians:
 *   post:
 *     summary: Create a new guardian
 *     tags: [Guardians]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - fullName
 *               - password
 *               - relationshipToStudent
 *             properties:
 *               fullName:
 *                 type: string
 *                 example: Jane Doe
 *               password:
 *                 type: string
 *                 example: password123
 *              phoneNumber:
 *                type: string
 *                example: "+1234567890"
 *               email:
 *                 type: string
 *                 format: email
 *                 example:
 *               relationshipToStudent:
 *                 type: string
 *                 enum: [ "parent", "guardian", "teacher" ]
 *     responses:
 *       201:
 *         description: Guardian created successfully
 *       400:
 *         description: Validation or request error
 */

// Create
router.post("/", async (req, res) => {
  try {
    const created = await Guardian.create(req.body);
    res.status(201).json(created);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

/**
 * @swagger
 * /api/guardians:
 *   get:
 *     summary: Get all guardians
 *     tags: [Guardians]
 *     responses:
 *       200:
 *         description: List of guardians sorted by newest first
 *       500:
 *         description: Server error
 */

// Read all
router.get("/", async (req, res) => {
  try {
    const guardians = await Guardian.find().sort({ createdAt: -1 });
    res.json(guardians);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * @swagger
 * /api/guardians/{id}:
 *   get:
 *     summary: Get a single guardian by ID
 *     tags: [Guardians]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB Guardian ID
 *     responses:
 *       200:
 *         description: Guardian details
 *       400:
 *         description: Invalid ID format
 *       404:
 *         description: Guardian not found
 */

// Read single by ID
router.get("/:id", async (req, res) => {
  try {
    const guardian = await Guardian.findById(req.params.id);
    if (!guardian) return res.status(404).json({ error: "Guardian not found" });
    res.json(guardian);
  } catch (error) {
    res.status(400).json({ error: "Invalid ID or request" });
  }
});

/**
 * @swagger
 * /api/guardians/{id}:
 *   put:
 *     summary: Update a guardian by ID
 *     tags: [Guardians]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB Guardian ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               fullName:
 *                 type: string
 *                 example: Jane Doe
 *               password:
 *                 type: string
 *                 example: password123
 *               relationshipToStudent:
 *                 type: string
 *                 enum: [ "parent", "guardian", "teacher" ]
 *     responses:
 *       200:
 *         description: Updated guardian record
 *       400:
 *         description: Validation error or invalid ID
 *       404:
 *         description: Guardian not found
 */
// Update by ID
router.put("/:id", async (req, res) => {
  try {
    const updated = await Guardian.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updated) return res.status(404).json({ error: "Guardian not found" });
    res.json(updated);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

/**
 * @swagger
 * /api/guardians/{id}:
 *   delete:
 *     summary: Delete a guardian by ID
 *     tags: [Guardians]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB Guardian ID
 *     responses:
 *       200:
 *         description: Guardian deleted
 *       400:
 *         description: Invalid ID format
 *       404:
 *         description: Guardian not found
 */
// Delete by ID
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Guardian.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Guardian not found" });
    res.json({ message: "Guardian deleted" });
  } catch (error) {
    res.status(400).json({ error: "Invalid ID or request" });
  }
});

export default router;
