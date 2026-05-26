const ENV = 'local';

const hosts = {
  local: 'http://localhost:3000',
  lan: 'http://192.168.1.20:3000',
  prod: 'https://api.example.com'
};

module.exports = {
  env: ENV,
  apiBaseUrl: hosts[ENV],
  enableMock: true,
  requestTimeout: 10000
};
