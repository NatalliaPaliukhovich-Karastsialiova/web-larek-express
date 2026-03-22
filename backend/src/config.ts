export const {
  PORT = 3000,
  DB_ADDRESS = 'mongodb://127.0.0.1:27017/weblarek',
  JWT_SECRET = 'some-secret-key',
  JWT_REFRESH_SECRET = 'some-refresh-secret-key',
  AUTH_ACCESS_TOKEN_EXPIRY = '1m',
  AUTH_REFRESH_TOKEN_EXPIRY = '7d',
} = process.env;
