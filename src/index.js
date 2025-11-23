import express from "express";
import catRouter from "./api/routes/cat-router.js";
import userRouter from "./api/routes/user-router.js";

const app = express();

app.use(express.json());

app.use("/cat", catRouter);
app.use("/user", userRouter);

// Add a root route handler
app.get('/', (req, res) => {
  res.send('API is up and running!');
});

const hostname = "127.0.0.1";
const port = 3000;

app.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});
