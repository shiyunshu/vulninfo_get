const api = require('../../utils/api');
const auth = require('../../utils/auth');

Page({
  data: {
    user: {},
    health: {}
  },

  onShow() {
    this.setData({ user: wx.getStorageSync('user') || {} });
  },

  async login() {
    const result = await auth.loginAsGuest();
    this.setData({ user: result.user });
    wx.showToast({ title: '已登录', icon: 'success' });
  },

  goFavorites() {
    wx.navigateTo({ url: '/pages/favorites/favorites' });
  },

  goSubscriptions() {
    wx.navigateTo({ url: '/pages/subscriptions/subscriptions' });
  },

  async checkHealth() {
    const health = await api.health();
    this.setData({ health });
  }
});
