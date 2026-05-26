Page({
  data: {
    url: ''
  },

  onLoad(options) {
    const rawUrl = options.url ? decodeURIComponent(options.url) : '';
    if (!/^https?:\/\//i.test(rawUrl)) {
      this.setData({ url: '' });
      return;
    }
    this.setData({ url: rawUrl });
  },

  onWebviewError() {
    wx.showModal({
      title: '页面无法打开',
      content: '该域名可能未配置为小程序业务域名，已为你复制链接，可在浏览器中打开。',
      showCancel: false,
      success: () => {
        if (this.data.url) {
          wx.setClipboardData({ data: this.data.url });
        }
      }
    });
  }
});
