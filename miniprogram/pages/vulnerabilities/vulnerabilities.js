const api = require('../../utils/api');

Page({
  data: {
    loading: false,
    items: [],
    page: 1,
    pageSize: 10,
    total: 0,
    hasMore: true,
    severity: '',
    pocStatus: '',
    source: ''
  },

  onLoad(options) {
    this.setData({
      severity: options.severity || '',
      pocStatus: options.pocStatus || '',
      source: options.source || ''
    });
    this.reload();
  },

  onShow() {
    const pending = wx.getStorageSync('pendingVulnFilter');
    if (!pending) return;
    wx.removeStorageSync('pendingVulnFilter');
    this.setData({
      severity: pending.severity || '',
      pocStatus: pending.pocStatus || '',
      source: pending.source || ''
    });
    this.reload();
  },

  onPullDownRefresh() {
    this.reload().finally(() => wx.stopPullDownRefresh());
  },

  onReachBottom() {
    if (!this.data.hasMore || this.data.loading) return;
    this.loadPage(this.data.page + 1);
  },

  async reload() {
    this.setData({ page: 1, items: [], hasMore: true });
    await this.loadPage(1);
  },

  async loadPage(page) {
    this.setData({ loading: true });
    try {
      const result = await api.vulnerabilities({
        page,
        pageSize: this.data.pageSize,
        severity: this.data.severity,
        pocStatus: this.data.pocStatus,
        source: this.data.source,
        sort: 'published_at'
      });
      const nextItems = page === 1 ? result.items : this.data.items.concat(result.items);
      this.setData({
        items: nextItems,
        page,
        total: result.total,
        hasMore: nextItems.length < result.total
      });
    } finally {
      this.setData({ loading: false });
    }
  },

  setSeverity(event) {
    this.setData({ severity: event.currentTarget.dataset.severity || '' });
    this.reload();
  },

  setPoc(event) {
    const poc = event.currentTarget.dataset.poc || '';
    this.setData({ pocStatus: this.data.pocStatus === poc ? '' : poc });
    this.reload();
  },

  setSource(event) {
    const source = event.currentTarget.dataset.source || '';
    this.setData({ source: this.data.source === source ? '' : source });
    this.reload();
  },

  goDetail(event) {
    wx.navigateTo({
      url: `/pages/vulnerability-detail/vulnerability-detail?id=${event.detail.id}`
    });
  }
});
