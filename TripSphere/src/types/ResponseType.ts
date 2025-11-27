export interface ApiResponse<T> {
    payload: T;
    message: string;
    status: number;
}