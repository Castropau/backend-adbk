export interface RegisterRequest {
    name: string;
    email: string;
}
export interface User {
    id: number;
    name: string;
    email: string;
}
export interface RegisterResponse {
    message: string;
    user: User;
}
export interface ApiErrorResponse {
    message: string;
}
//# sourceMappingURL=register.d.ts.map