import Ajv, { type AnySchema } from "ajv";

const ajv = new Ajv();

export function createSchemaValidator(schema: AnySchema) {
  const validate = ajv.compile(schema);

  return (data: unknown): { valid: boolean; errors: string } => {
    const result = validate(data);

    if (typeof result !== "boolean") {
      throw new Error("Asynchronous schemas are not supported.");
    }

    return {
      valid: result,
      errors: JSON.stringify(validate.errors ?? []),
    };
  };
}
