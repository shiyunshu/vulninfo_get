const api = require('../../utils/api');

Page({
  data: {
    value: '',
    items: []
  },

  onShow() {
    this.loadData();
  },

  async loadData() {
    const items = await api.subscriptions();
    this.setData({ items: items || [] });
  },

  onInput(event) {
    this.setData({ value: event.detail.value });
  },

  async add() {
    const value = this.data.value.trim();
    if (!value) return;
    await api.addSubscription({ type: 'keyword', value });
    this.setData({ value: '' });
    this.loadData();
  },

  async remove(event) {
    await api.removeSubscription(event.currentTarget.dataset.id);
    this.loadData();
  }
});
