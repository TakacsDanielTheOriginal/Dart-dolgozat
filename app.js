import express from "express";
import authRouter from "./router/auth.js";
import eventsRouter from "./router/events.js";

const PORT = 3000;
const app = express();

app.use(express.json());

app.use("/api", authRouter);
app.use("/api", eventsRouter);

app.use(express.static("public"));

app.listen(PORT, (req, res) => {
  console.log(`Server runs on port: http://localhost:${PORT}`);
});
