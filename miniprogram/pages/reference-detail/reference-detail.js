Page({
  data: {
    title: '',
    url: ''
  },

  onLoad(options) {
    const url = options.url ? decodeURIComponent(options.url) : '';
    const title = options.title ? decodeURIComponent(options.title) : '';
    this.setData({
      title,
      url: /^https?:\/\//i.test(url) ? url : ''
    });
  },

  openWebview() {
    if (!this.data.url) {
      wx.showToast({ title: '链接格式不正确', icon: 'none' });
      return;
    }
    wx.navigateTo({
      url: `/pages/reference-webview/reference-webview?url=${encodeURIComponent(this.data.url)}`
    });
  },

  copyUrl() {
    if (!this.data.url) return;
    wx.setClipboardData({ data: this.data.url });
  }
});
