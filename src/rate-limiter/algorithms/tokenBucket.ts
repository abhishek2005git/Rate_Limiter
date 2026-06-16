const tokenBucket = (ip: string, store: Map<string, {tokens: number, lastRefilledTime: number}>): boolean => {
    const currTime = Date.now();

    const BUCKET_CAPACITY = 10;
    const REFILL_RATE_PER_SEC = 2; // tokens per second
    const REFILL_RATE_PER_MS = REFILL_RATE_PER_SEC / 1000;

    const record = store.get(ip);

    if(!record) {
        store.set(ip, {tokens: BUCKET_CAPACITY - 1, lastRefilledTime: currTime});
        return true;
    }

    const timeElapsed = currTime - record.lastRefilledTime;
    const tokensToAdd = Math.floor(timeElapsed * REFILL_RATE_PER_MS);

    record.tokens = Math.min(BUCKET_CAPACITY, record.tokens + tokensToAdd);
    record.lastRefilledTime = currTime;

    if(record.tokens >= 1) {
        record.tokens -= 1;
        return true;
    }

    return false;
}

export default tokenBucket;