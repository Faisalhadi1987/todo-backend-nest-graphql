"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.encodeCursor = encodeCursor;
exports.decodeCursor = decodeCursor;
function encodeCursor(date, id) {
    return Buffer.from(`${date.toISOString()}|${id}`).toString('base64');
}
function decodeCursor(cursor) {
    const decoded = Buffer.from(cursor, 'base64').toString('utf8');
    const parts = decoded.split('|');
    if (parts.length !== 2) {
        throw new Error('Invalid cursor');
    }
    const [dateStr, id] = parts;
    return { date: new Date(dateStr), id };
}
//# sourceMappingURL=cursor.js.map