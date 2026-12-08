import { FileUtils } from './FileUtils';

export class JsonUtils {
  static parse<T>(text: string): T {
    return JSON.parse(text) as T;
  }

  static stringify(value: unknown, pretty = true): string {
    return pretty ? JSON.stringify(value, null, 2) : JSON.stringify(value);
  }

  static async read<T>(filePath: string): Promise<T> {
    return FileUtils.readJson<T>(filePath);
  }

  static async write(filePath: string, value: unknown): Promise<void> {
    await FileUtils.writeJson(filePath, value);
  }

  static compare(expected: unknown, actual: unknown): boolean {
    return JSON.stringify(expected) === JSON.stringify(actual);
  }
}
