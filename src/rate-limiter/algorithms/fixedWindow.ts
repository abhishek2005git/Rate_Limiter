
const fixedWindow = (ip : string, rateLimitingMap : Map<string, { requests: number, windowStart: number }>): boolean => {
    const currTime = Date.now();
    const WINDOW_SIZE = 60000; // 1 minute
    const MAX_REQUESTS = 5;

    const record = rateLimitingMap.get(ip);

    if(!record || (currTime - record.windowStart >= WINDOW_SIZE)) {
        rateLimitingMap.set(ip, { requests: 1, windowStart: currTime });
        return true;
    }

    if(record.requests >= MAX_REQUESTS) return false;

    record.requests += 1;

    return true;
}

export default fixedWindow;