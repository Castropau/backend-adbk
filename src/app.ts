// import express, { Request, Response } from "express";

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
import dotenv from "dotenv";
dotenv.config();

// import express from "express";
import cors from "cors";
import registerRoute from "./routes/register";
import express, { Request, Response } from "express";
import usersRoute from "./routes/users";

const app = express();
const PORT = process.env.PORT || 3002;

app.use(cors());
app.use(express.json());

app.use("/api", registerRoute);

app.get("/api", (req, res) => {
  const patrons = [
    { id: 1, name: "John Doe", status: "active" },
    { id: 2, name: "Jane Smith", status: "inactive" },
    { id: 3, name: "Alice Johnson", status: "active" },
    { id: 4, name: "Bob Brown", status: "active" },
  ];
  res.json(patrons);
  console.log(patrons);
});

app.get("/dashboard", (req, res) => {
  // res.send("✅ Express + TypeScript is working!");
  const data = [
    { id: 1, email: "paulo@gmail.com"},
    { id: 2, email: "castro@gmail.com " },
  ];
  res.json(data);
  
});
const users = [
  { id: 1, name: "Paulo Castro" },
  { id: 2, name: "Castro Pau" },
];

app.get("/", (req, res) => {
  res.send("✅ Express + TypeScript is working!");
});

app.get("/api/users/:id", (req: Request, res: Response) => {
  const id = Number(req.params.id);

  const user = users.find(u => u.id === id);


  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json(user);
});


app.use("")





app.use("/api/users", usersRoute);
// app.use("/api/update/users", usersRoute);


app.listen(Number(PORT), "0.0.0.0", () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});

