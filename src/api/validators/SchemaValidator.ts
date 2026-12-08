import Ajv, { ValidateFunction } from 'ajv';

export class SchemaValidator {
  private readonly ajv: Ajv;

  constructor() {
    this.ajv = new Ajv({ allErrors: true, strict: false });
  }

  compile<T>(schema: object): ValidateFunction<T> {
    return this.ajv.compile<T>(schema);
  }

  validate<T>(schema: object, value: unknown): value is T {
    const validate = this.compile<T>(schema);
    if (validate(value)) return true;
    throw new Error(`Schema validation failed: ${this.ajv.errorsText(validate.errors)}`);
  }
}
