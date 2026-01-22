/* eslint-disable @typescript-eslint/no-explicit-any */

export interface ValidationError {
  [key: string]: string | ValidationError | ValidationError[];
}

export interface ValidationResult {
  isValid: boolean;
  errors: ValidationError;
}

export class AppError extends Error {
  constructor(
    public statusCode: number,
    public message: string,
    public errors?: ValidationError
  ) {
    super(message);
    this.name = "AppError";
  }
}

export class ValidationErrorResponse extends AppError {
  constructor(errors: ValidationError) {
    super(400, "Validation failed", errors);
    this.name = "ValidationError";
  }
}

export class NotFoundError extends AppError {
  constructor(message: string) {
    super(404, message);
    this.name = "NotFoundError";
  }
}

export class ConflictError extends AppError {
  constructor(message: string) {
    super(409, message);
    this.name = "ConflictError";
  }
}
