import 'dotenv/config';

export const env = {
  uiBaseUrl: process.env.UI_BASE_URL || 'https://eventhub.rahulshettyacademy.com/',
  apiBaseUrl: process.env.API_BASE_URL || 'https://api.eventhub.rahulshettyacademy.com/api',
  username: process.env.APP_USER,
  password: process.env.APP_PASS,
};