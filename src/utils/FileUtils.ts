import fs from 'node:fs/promises';
import path from 'node:path';

export class FileUtils {
  static async exists(filePath: string): Promise<boolean> {
    try {
      await fs.access(path.resolve(filePath));
      return true;
    } catch {
      return false;
    }
  }

  static async readText(filePath: string): Promise<string> {
    return fs.readFile(path.resolve(filePath), 'utf8');
  }

  static async writeText(filePath: string, content: string): Promise<void> {
    const resolved = path.resolve(filePath);
    await fs.mkdir(path.dirname(resolved), { recursive: true });
    await fs.writeFile(resolved, content, 'utf8');
  }

  static async readJson<T>(filePath: string): Promise<T> {
    return JSON.parse(await this.readText(filePath)) as T;
  }

  static async writeJson(filePath: string, value: unknown): Promise<void> {
    await this.writeText(filePath, `${JSON.stringify(value, null, 2)}\n`);
  }
}
