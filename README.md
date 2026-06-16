# 🚦 Rate Limiter Service (TypeScript)

AI-Slop alert!!!!! :}

An industry-grade, in-memory rate-limiting middleware service built from scratch in TypeScript. 

This project is a practical, code-level implementation of the concepts discussed in **Chapter 4 of Alex Xu's "System Design Interview"** book. It features modular, memory-efficient implementations of three core rate-limiting algorithms, designed to be seamlessly integrated into Express.js applications.

## 🏛️ System Architecture

The architecture relies on a clean separation of concerns. The Express HTTP layer is completely decoupled from the core mathematical algorithms, allowing algorithms to be swapped instantly via the Strategy Pattern.


<img width="1124" height="492" alt="image" src="https://github.com/user-attachments/assets/bf5c514f-aee0-4abe-b166-3a4e1d50c06f" />


## 📂 Project Structure
```text
src/
├── rate-limiter/
│   ├── algorithms/
│   │   ├── fixedWindow.ts      # Fixed Window Counter logic
│   │   ├── leakyBucket.ts      # Virtual Drain implementation
│   │   └── tokenBucket.ts      # Virtual Refill implementation
│   │
│   └── rateLimiter.ts          # Express Middleware & Memory Store
│
├── app.ts                      # Express App Configuration
└── index.ts                    # Network Bootstrapper
```
## 🧠 Supported Algorithms

This repository implements three distinct rate-limiting strategies from scratch, utilizing mathematical time-delta calculations to ensure high performance without locking the Node.js event loop.

## 1. Fixed Window Counter
   
Time is divided into distinct, non-overlapping windows (e.g., 1 minute). Each window has a counter. When a request arrives, the counter for the current window is incremented. If the counter exceeds the threshold, requests are dropped until the next window begins.

Pros: Highly memory efficient and easy to understand.

Cons: Susceptible to the "Edge Spike" problem, where a user can exhaust their limit at the very end of one window and immediately exhaust the next limit at the start of the next window, causing a burst of 2x the allowed traffic.

## 2. Leaky Bucket (Traffic Shaping)
   
Imagine a bucket with a small hole at the bottom. Requests pour into the top of the bucket at an uneven rate, but they leak out of the bottom at a perfectly constant, steady rate. If the bucket overflows, new requests are discarded.

Implementation: Implemented using a "Virtual Drain" technique to avoid CPU-intensive background intervals.

Pros: Excellent for smoothing out bursty traffic and protecting downstream databases by enforcing a perfectly stable outflow.

Cons: A massive burst of illegitimate traffic can fill up the bucket with old requests, preventing legitimate new requests from entering until the bucket slowly drains.

## 3. Token Bucket (Industry Standard)
   
The algorithm used by industry leaders like AWS and Stripe. A bucket holds a maximum number of "tokens". New tokens are continuously added to the bucket at a fixed rate. Every incoming request must remove a token from the bucket to proceed. If the bucket is empty, the request is blocked.

Implementation: Uses a "Virtual Refill" math strategy to calculate time deltas and refill tokens on-demand the millisecond a request arrives.

Pros: The perfect middle ground. It allows for sudden, large bursts of traffic (up to the bucket capacity) but tightly restricts long-term sustained spam.

## Usage Example

Easily protect any Express route by injecting the middleware:

```typeScript
import express from 'express';
import rateLimiter from './rate-limiter/rateLimiter.js';

const app = express();

app.get('/api/data', rateLimiter, (req, res) => {
    res.json({ message: "Success! You bypassed the rate limiter." });
});
```
