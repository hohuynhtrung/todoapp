export type FieldError = { field: string; message: string };

export class ApiError extends Error {
  status: number;
  code: string;
  details: FieldError[];

  constructor(
    status: number,
    code: string,
    message: string,
    details: FieldError[] = [],
  ) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

// Thông báo hiển thị cho người dùng, ánh xạ theo mã lỗi của API
const MESSAGES: Record<string, string> = {
  NETWORK_ERROR: "Cannot reach the server. Please try again.",
  INVALID_CREDENTIALS: "Incorrect email or password.",
  EMAIL_NOT_VERIFIED: "Please verify your email before logging in.",
  EMAIL_TAKEN: "This email is already registered.",
  INVALID_TOKEN: "This link is invalid or has expired.",
  VALIDATION_ERROR: "Please check the highlighted fields.",
  LABEL_EXISTS: "A label with this name already exists.",
  LABEL_LIMIT: "You've reached the maximum number of labels.",
  FILTER_LIMIT: "You've reached the maximum number of filters.",
};

export function getErrorMessage(
  err: unknown,
  fallback = "Something went wrong. Please try again.",
) {
  if (err instanceof ApiError) {
    if (err.status === 429)
      return "Too many attempts. Please try again in a few minutes.";
    return MESSAGES[err.code] ?? err.message;
  }
  return fallback;
}

// Lỗi theo từng ô nhập (API trả về khi dữ liệu không hợp lệ)
export function getFieldErrors(err: unknown): Record<string, string> {
  const result: Record<string, string> = {};
  if (err instanceof ApiError) {
    for (const d of err.details)
      if (!result[d.field]) result[d.field] = d.message;
  }
  return result;
}
