import { test, expect } from '@playwright/test';
import { apiContext } from '../utils/apiClient';
import { UserService } from '../services/user.service';
import { readCSV } from '../utils/csvReader';

const testData = readCSV('api_test_data.csv');

test.describe('User API - Positive Scenarios', () => {
  for (const data of testData.filter((d: any) => d.expectedStatus === '200') as Array<any>) {
    test(data.testCase, async () => {
      const context = await apiContext();
      const userService = new UserService(context);

      const response = await userService.getUser(data.userId);
      expect(response.status()).toBe(200);

      const body = await response.json();
      expect(body.id).toBe(Number(data.userId));
    });
  }
});