const api = require('../../utils/api');

Page({
  data: {
    keyword: '',
    history: [],
    loading: false,
    searched: false,
    items: []
  },

  onLoad() {
    this.setData({ history: wx.getStorageSync('searchHistory') || [] });
  },

  onInput(event) {
    this.setData({ keyword: event.detail.value });
  },

  useHistory(event) {
    this.setData({ keyword: event.currentTarget.dataset.keyword || '' });
    this.doSearch();
  },

  async doSearch() {
    const keyword = this.data.keyword.trim();
    if (!keyword) return;
    this.setData({ loading: true, searched: true });
    try {
      const result = await api.search(keyword);
      const history = [keyword].concat(this.data.history.filter((item) => item !== keyword)).slice(0, 10);
      wx.setStorageSync('searchHistory', history);
      this.setData({ items: result.items || [], history });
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
