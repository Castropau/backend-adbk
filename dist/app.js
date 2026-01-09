"use strict";
// import express, { Request, Response } from "express";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// const app = express();
// const PORT = 3000;
// // app.get("/", (req: Request, res: Response) => {
// //   res.send("✅ Express + TypeScript is working!");
// // });
// app.use("/api/auth", authRoutes);
// app.get("/api", (req: Request, res: Response) => {
//   const patrons = [
//     { id: 1, name: "John Doe", status: "active" },
//     { id: 2, name: "Jane Smith", status: "inactive" },
//     { id: 3, name: "Alice Johnson", status: "active" },
//     { id: 4, name: "Bob Brown", status: "active" },
//   ];
//   res.json(patrons);
//   console.log(patrons);
// });
// // app.listen(PORT, () => {
// //   console.log(`Server running on http://localhost:${PORT}`);
// // });
// app.listen(PORT, "0.0.0.0",() => {
//   console.log(`Server running on http://localhost:${PORT}`);
// });
// import express from "express";
// import cors from "cors";
// import registerRoute from "./routes/register";
// const app = express();
// const PORT = 3002;
// app.use(cors());
// app.use(express.json());
// app.use("/api", registerRoute);
// app.listen(PORT, "0.0.0.0", () => {
//   console.log(`Backend running on http://localhost:${PORT}`);
// });
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const register_1 = __importDefault(require("./routes/register"));
const app = (0, express_1.default)();
const PORT = process.env.PORT || 3002;
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use("/api", register_1.default);
app.listen(Number(PORT), "0.0.0.0", () => {
    console.log(`Backend running on http://localhost:${PORT}`);
});
