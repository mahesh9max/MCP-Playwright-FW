import winston from 'winston';

const sensitiveKeys = ['authorization', 'cookie', 'password', 'token', 'set-cookie'];

export function maskSensitiveData(value: unknown): unknown {
  if (typeof value !== 'object' || value === null) return value;
  if (Array.isArray(value)) return value.map(maskSensitiveData);
  const result: Record<string, unknown> = {};
  for (const [key, nestedValue] of Object.entries(value)) {
    result[key] = sensitiveKeys.includes(key.toLowerCase())
      ? '[REDACTED]'
      : maskSensitiveData(nestedValue);
  }
  return result;
}

export class Logger {
  private readonly logger: winston.Logger;

  constructor(context = 'playwright-framework') {
    this.logger = winston.createLogger({
      level: process.env.LOG_LEVEL ?? 'info',
      defaultMeta: { context },
      format: winston.format.combine(winston.format.timestamp(), winston.format.json()),
      transports: [
        new winston.transports.Console(),
        new winston.transports.File({ filename: 'reports/framework.log' }),
      ],
    });
  }

  info(message: string, metadata?: unknown): void {
    this.logger.info(message, { data: maskSensitiveData(metadata) });
  }

  debug(message: string, metadata?: unknown): void {
    this.logger.debug(message, { data: maskSensitiveData(metadata) });
  }

  warn(message: string, metadata?: unknown): void {
    this.logger.warn(message, { data: maskSensitiveData(metadata) });
  }

  error(message: string, metadata?: unknown): void {
    this.logger.error(message, { data: maskSensitiveData(metadata) });
  }
}
