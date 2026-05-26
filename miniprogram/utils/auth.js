const api = require('./api');

async function loginAsGuest() {
  const result = await api.login({ mode: 'guest' });
  const app = getApp();
  app.globalData.token = result.token;
  app.globalData.user = result.user;
  wx.setStorageSync('token', result.token);
  wx.setStorageSync('user', result.user);
  return result;
}

module.exports = {
  loginAsGuest
};
