import type { AxiosError } from "axios";
import type { ApiErrorResponse, ApiResponse } from "../../types/ResponseType";

type MetaErrorShape = {
  success?: boolean;
  error?: { code?: string; message?: string; stack?: string };
  message?: string;
};

export function normalizeQuery(value: string) {
  return value.trim().toLowerCase();
}

export function extractMetaPayload<T>(data: ApiResponse<unknown> | T[] | null): T[] {
  if (!data) return [];
  if (Array.isArray(data)) return data as T[];
  const candidate = data as ApiResponse<unknown>;
  if (Array.isArray(candidate.payload)) return candidate.payload as T[];
  if (Array.isArray((candidate as any).data)) return (candidate as any).data as T[];
  return [];
}

export function getMetaErrorMessage(
  err: AxiosError<ApiErrorResponse | MetaErrorShape> | unknown,
  fallback: string
) {
  const error = err as AxiosError<ApiErrorResponse | MetaErrorShape>;
  const data = error.response?.data as MetaErrorShape | ApiErrorResponse | undefined;
  return (
    data?.error?.message ||
    (data as ApiErrorResponse | undefined)?.message ||
    error.message ||
    fallback
  );
}
