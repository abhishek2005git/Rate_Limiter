import express from "express";
import rateLimiter from "./rate-limiter/rateLimiter.js";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Hello World!");
});

app.get("/api/data", rateLimiter, (req, res) => {
    res.json({message: "You r not rate limited!!! LFG!!!"});
});

export default app; 