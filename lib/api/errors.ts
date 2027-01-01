
import type { ApiFailure } from "./types";

export function normalizeError(
  error: unknown,
  status?: number
): ApiFailure {
  if (status !== undefined) {
    return {
      success: false,
      data: null,
      error: {
        message: getErrorMessage(status),
        code: `HTTP_${status}`,
      },
      meta: null,
    };
  }

  if (error instanceof Error) {
    if (error.name === "AbortError") {
      return {
        success: false,
        data: null,
        error: {
          message: error.message,
          code: "REQUEST_ABORTED",
        },
        meta: null,
      };
    }

    return {
      success: false,
      data: null,
      error: {
        message: error.message,
        code: "NETWORK_ERROR",
      },
      meta: null,
    };
  }

  return {
    success: false,
    data: null,
    error: {
      message: "An unexpected error occurred",
      code: "UNKNOWN_ERROR",
    },
    meta: null,
  };
}

export function getErrorMessage(status: number): string {
  switch (status) {
    case 400:
      return "Bad Request";

    case 401:
      return "Unauthorized";

    case 403:
      return "Forbidden";

    case 404:
      return "Resource not found";

    case 500:
      return "Internal Server Error";

    default:
      return "Something went wrong";
  }
}
