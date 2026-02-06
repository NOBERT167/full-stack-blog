import express from "express";
import { createServer } from "http";
import cors from "cors";
import connectDb from "./Lib/connectDb.js";
import postRouter from "./routes/post.route.js";
const PORT = process.env.PORT || 5000;

const app = express();

app.use(express.json());

app.use(cors());

app.use("/api/posts", postRouter);

const server = createServer(app);

server.listen(PORT, () => {
  connectDb();
  console.log(`Server running on http://localhost:${PORT}`);
});
