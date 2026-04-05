// simple logger utility; can be replaced with winston or pino for production
export function log(message: string, level: 'info' | 'warn' | 'error' = 'info') {
  const prefix = `[${new Date().toISOString()}]`;
  switch (level) {
    case 'info':
      console.log(prefix, message);
      break;
    case 'warn':
      console.warn(prefix, message);
      break;
    case 'error':
      console.error(prefix, message);
      break;
  }
}
