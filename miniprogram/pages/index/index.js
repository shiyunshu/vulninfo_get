const api = require('../../utils/api');

Page({
  data: {
    loading: true,
    hotVulnerabilities: [],
    latestVulnerabilities: []
  },

  onLoad() {
    this.loadData();
  },

  onPullDownRefresh() {
    this.loadData().finally(() => wx.stopPullDownRefresh());
  },

  async loadData() {
    this.setData({ loading: true });
    try {
      const [hot, latest] = await Promise.all([
        api.hotVulnerabilities(),
        api.vulnerabilities({ page: 1, pageSize: 5, sort: 'published_at' })
      ]);
      this.setData({
        hotVulnerabilities: hot || [],
        latestVulnerabilities: latest.items || []
      });
    } finally {
      this.setData({ loading: false });
    }
  },

  goSearch() {
    wx.switchTab({ url: '/pages/search/search' });
  },

  goList() {
    wx.switchTab({ url: '/pages/vulnerabilities/vulnerabilities' });
  },

  goListWithFilter(event) {
    const { filter, poc, source } = event.currentTarget.dataset;
    wx.setStorageSync('pendingVulnFilter', {
      severity: filter || '',
      pocStatus: poc || '',
      source: source || ''
    });
    wx.switchTab({
      url: '/pages/vulnerabilities/vulnerabilities'
    });
  },

  goDetail(event) {
    wx.navigateTo({
      url: `/pages/vulnerability-detail/vulnerability-detail?id=${event.detail.id}`
    });
  }
});
