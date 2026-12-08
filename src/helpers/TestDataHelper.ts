import { FileUtils } from '../utils/FileUtils';
import { RandomDataUtils } from '../utils/RandomDataUtils';

export interface UiTestUser {
  username: string;
  password: string;
  email: string;
}

export class TestDataHelper {
  static async readJson<T>(relativePath: string): Promise<T> {
    return FileUtils.readJson<T>(relativePath);
  }

  static uniqueUser(password = RandomDataUtils.password()): UiTestUser {
    return {
      username: RandomDataUtils.username(),
      password,
      email: RandomDataUtils.email(),
    };
  }
}
