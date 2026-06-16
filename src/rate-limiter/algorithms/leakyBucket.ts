const leakyBucket = (ip: string, store: Map<string, {waterLevel: number, lastUpdatedAt: number}>): boolean => {
    const currTime = Date.now();

    const BUCKET_CAPACITY = 10;
    const LEAK_RATE_PER_SEC = 2; //  request per second
    const LEAK_RATE_PER_MS = LEAK_RATE_PER_SEC / 1000;

    const record = store.get(ip);

    if(!record) {
        store.set(ip, {waterLevel: 1, lastUpdatedAt: currTime});
        return true;
    }

    const timeElapsed = currTime - record.lastUpdatedAt;
    const leakAmount = Math.floor(timeElapsed * LEAK_RATE_PER_MS);

    record.waterLevel = Math.max(0, record.waterLevel - leakAmount);
    record.lastUpdatedAt = currTime;

    if(record.waterLevel + 1 >= BUCKET_CAPACITY) {
        return false;
    }

    record.waterLevel += 1;

    return true;
}

export default leakyBucket;