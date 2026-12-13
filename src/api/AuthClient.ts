import { APIRequestContext } from "@playwright/test";

export interface LoginRequest {
  username: string;
  password: string;
  expiresInMins?: number;
}
export interface LoginResponse {
  id: number;
  username: string;
  email: string;
  accessToken: string;
  refreshToken: string;
}

export class AuthClient {
  private readonly baseUrl: string;

  constructor(
    private readonly request: APIRequestContext,
    baseUrl?: string,
  ) {
    this.baseUrl = baseUrl ?? "https://dummyjson.com";
  }

  async login(credentials: LoginRequest): Promise<LoginResponse> {
    const response = await this.request.post(`${this.baseUrl}/auth/login`, {
      data: credentials,
    });

    if (!response.ok()) {
      const errorBody = await response.text();
      throw new Error(`Login failed with status ${response.status()}`, {
        cause: new Error(errorBody),
      });
    }

    return (await response.json()) as LoginResponse;
  }
}
