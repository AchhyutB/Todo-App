import express from "express";
import cors from "cors";
import todoRoutes from "./routes/todos.js";

const PORT = 5000;
const app = express();

app.use(cors());
app.use(express.json());

app.use("/todos", todoRoutes);

app.listen(PORT, () => {
  console.log(`Server is Running in Port:${PORT}`);
});
