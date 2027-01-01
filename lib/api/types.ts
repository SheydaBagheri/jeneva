
export type ApiError = {
  code: string;
  message: string;
};

export type ApiMeta = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

export type ApiSuccess<T> = {
  data: T;
  success: true;
  error: null;
  meta: ApiMeta | null;
};

export type ApiFailure = {
  data: null;
  success: false;
  error: ApiError;
  meta: null;
};

export type CreateUserRequest = {
  name: string;
  email: string;
  password: string;
};

export type UpdateUserRequest = {
  name?: string;
  email?: string;
};

export type ApiResponse<T> = ApiSuccess<T> | ApiFailure;
