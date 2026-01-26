export interface ApiResponse<T> {
  payload: T;
  message: string;
  status?: number;
  success?: boolean;
  cache?: boolean;
  error?: { code?: string; message?: string; stack?: string };
}

export interface ApiErrorResponse {
  message: string;
  success?: boolean;
  status?: number;
  errors?: string[] | Record<string, string[]>;
  error?: { code?: string; message?: string; stack?: string };
}
