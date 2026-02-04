import { APIRequestContext } from '@playwright/test';

export class UserService {
  constructor(private request: APIRequestContext) {}

  async getUser(userId: number) {
    return await this.request.get(`/users/${userId}`);
  }

  async createUser(payload: any) {
    return await this.request.post('/users', { data: payload });
  }
}