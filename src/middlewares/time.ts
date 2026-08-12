import type { Request, Response, NextFunction } from 'express';

export function addTimestamp(req: Request, res: Response, next: NextFunction) {
    req.timestamp = Date.now();  // req does not naturally have timestamp as property so gonna add exclusively in global
    next();
}