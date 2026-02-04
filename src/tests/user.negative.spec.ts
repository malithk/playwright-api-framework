import test, { expect } from "@playwright/test";
import { UserService } from "../services/user.service";
import { apiContext } from "../utils/apiClient";

test('Invalid user should return 404', async () => {
  const context = await apiContext();
  const userService = new UserService(context);

  const response = await userService.getUser(9999);
  expect(response.status()).toBe(404);
});

test('Empty user ID', async () => {
  const context = await apiContext();
  const response = await context.get('/users/');
  expect(response.status()).toBeGreaterThanOrEqual(400);
});