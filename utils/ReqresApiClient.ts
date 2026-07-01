import { APIRequestContext } from '@playwright/test';

const BASE_URL = 'https://reqres.in';

export class ReqresApiClient {
  private readonly request: APIRequestContext;
  private readonly apiKey: string;

  constructor(request: APIRequestContext) {
    this.request = request;
    this.apiKey = process.env.REQRES_API_KEY ?? '';
  }

  private get headers() {
    return {
      'Content-Type': 'application/json',
      'x-api-key': this.apiKey,
    };
  }

  async login(email: string, password?: string) {
    const body: Record<string, string> = { email };
    if (password !== undefined) body.password = password;
    return this.request.post(`${BASE_URL}/api/login`, { data: body, headers: this.headers });
  }

  async register(email: string, password?: string) {
    const body: Record<string, string> = { email };
    if (password !== undefined) body.password = password;
    return this.request.post(`${BASE_URL}/api/register`, { data: body, headers: this.headers });
  }

  async getUser(userId: number, authHeader?: string) {
    const headers: Record<string, string> = authHeader
      ? { ...this.headers, Authorization: authHeader }
      : this.headers;
    return this.request.get(`${BASE_URL}/api/users/${userId}`, { headers });
  }

  async createUser(name: string, job: string) {
    return this.request.post(`${BASE_URL}/api/users`, {
      data: { name, job },
      headers: this.headers,
    });
  }

  async updateUser(userId: string | number, name: string, job: string) {
    return this.request.put(`${BASE_URL}/api/users/${userId}`, {
      data: { name, job },
      headers: this.headers,
    });
  }

  async deleteUser(userId: string | number) {
    return this.request.delete(`${BASE_URL}/api/users/${userId}`, { headers: this.headers });
  }
}
