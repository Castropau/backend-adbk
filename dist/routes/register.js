"use strict";
// import { Router, Request, Response } from "express";
// import { pool } from "../db";
Object.defineProperty(exports, "__esModule", { value: true });
// const router = Router();
// router.post("/register", async (req: Request, res: Response) => {
//   const { name, email } = req.body;
//   if (!name || !email) {
//     return res.status(400).json({ message: "Name and email are required" });
//   }
//   try {
//     const result = await pool.query(
//       "INSERT INTO users (name, email) VALUES ($1, $2) RETURNING id, name, email",
//       [name, email]
//     );
//     res.status(201).json({
//       message: "User registered successfully",
//       user: result.rows[0],
//     });
//   } catch (error: any) {
//     if (error.code === "23505") {
//       return res.status(409).json({ message: "Email already exists" });
//     }
//     res.status(500).json({ message: "Server error" });
//   }
// });
// export default router;
const express_1 = require("express");
const db_1 = require("../db");
const router = (0, express_1.Router)();
router.post("/register", async (req, res) => {
    const { name, email } = req.body;
    if (!name || !email) {
        return res.status(400).json({ message: "Name and email are required" });
    }
    try {
        // Insert user and return typed User
        const result = await db_1.pool.query("INSERT INTO users (name, email) VALUES ($1, $2) RETURNING id, name, email", [name, email]);
        res.status(201).json({
            message: "User registered successfully",
            user: result.rows[0],
        });
    }
    catch (error) {
        // Inline type narrowing
        if (typeof error === "object" &&
            error !== null &&
            "code" in error &&
            error.code === "23505") {
            return res.status(409).json({ message: "Email already exists" });
        }
        res.status(500).json({ message: "Server error" });
    }
});
exports.default = router;
