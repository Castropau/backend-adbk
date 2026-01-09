// src/routes/users.ts
import { Router, Request, Response } from "express";
import { pool } from "../db";

const router = Router();

interface User {
  id: number;
  name: string;
  email: string;
}

// GET /api/users
router.get("/", async (req: Request, res: Response) => {
  try {
    const result = await pool.query<User>("SELECT id, name, email FROM users");
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error fetching users" });
  }
});
interface UpdateUserBody {
  name?: string;
  email?: string;
}

// PUT /api/users/:id
router.put("/:id", async (req: Request<{ id: string }, {}, UpdateUserBody>, res: Response) => {
  const userId = Number(req.params.id);
  const { name, email } = req.body;

  if (!name && !email) {
    return res.status(400).json({ message: "Nothing to update" });
  }

  try {
    const result = await pool.query(
      `
      UPDATE users
      SET
        name = COALESCE($1, name),
        email = COALESCE($2, email)
      WHERE id = $3
      RETURNING id, name, email
      `,
      [name ?? null, email ?? null, userId]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({
      message: "User updated successfully",
      user: result.rows[0],
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error updating user" });
  }
});
export default router;



