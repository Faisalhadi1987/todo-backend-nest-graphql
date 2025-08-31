export function encodeCursor(date: Date, id: string): string {
  return Buffer.from(`${date.toISOString()}|${id}`).toString('base64');
}

export function decodeCursor(cursor: string): { date: Date; id: string } {
  const decoded = Buffer.from(cursor, 'base64').toString('utf8');
  const parts = decoded.split('|');
  if (parts.length !== 2) {
    throw new Error('Invalid cursor');
  }
  const [dateStr, id] = parts as [string, string];
  return { date: new Date(dateStr), id };
}
