interface FakerInstance {
  internet: {
    email(): string;
    username(): string;
    password(options: { length: number; prefix: string }): string;
  };
  person: { fullName(): string };
  phone: { number(): string };
  string: { alphanumeric(length: number): string };
}

const { faker } = require('@faker-js/faker') as { faker: FakerInstance };

export class RandomDataUtils {
  static email(): string {
    return faker.internet.email();
  }

  static name(): string {
    return faker.person.fullName();
  }

  static phoneNumber(): string {
    return faker.phone.number();
  }

  static username(): string {
    return `${faker.internet.username()}-${faker.string.alphanumeric(6)}`;
  }

  static password(): string {
    return faker.internet.password({ length: 16, prefix: 'Aa1!' });
  }
}
