const api = require('../../utils/api');

Page({
  data: {
    loading: true,
    items: []
  },

  onShow() {
    this.loadData();
  },

  async loadData() {
    this.setData({ loading: true });
    try {
      const items = await api.favorites();
      this.setData({ items: items || [] });
    } finally {
      this.setData({ loading: false });
    }
  },

  goDetail(event) {
    wx.navigateTo({
      url: `/pages/vulnerability-detail/vulnerability-detail?id=${event.detail.id}`
    });
  }
});
