import type { Request, Response, NextFunction, RequestHandler} from "express";
import tokenBucket from "./algorithms/tokenBucket.js";
// import leakyBucket from "./algorithms/leakyBucket.js";
// import fixedWindow from "./algorithms/fixedWindow.js";

const rateLimitingMap = new Map();

const rateLimiter: RequestHandler = (req: Request, res: Response, next: NextFunction) => {
    const ip = req.ip;

    const isAllowed = tokenBucket(ip as string, rateLimitingMap);

    if(!isAllowed) {
        return res.status(429).json({message: "Too many requests. You are being rate limited."});
    }

    next();
}

export default rateLimiter;