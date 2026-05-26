const format = require('../../utils/format');

Component({
  properties: {
    item: {
      type: Object,
      value: {}
    },
    showPoc: {
      type: Boolean,
      value: true
    },
    compact: {
      type: Boolean,
      value: false
    }
  },
  data: {
    dateText: '',
    productText: '',
    displayId: ''
  },
  observers: {
    item(value) {
      this.syncView(value);
    }
  },
  lifetimes: {
    attached() {
      this.syncView(this.properties.item);
    }
  },
  methods: {
    syncView(item) {
      const products = item && item.affectedProducts ? item.affectedProducts : [];
      this.setData({
        dateText: format.dateText(item && item.publishedAt),
        productText: products.length ? products.join('、') : '影响产品待确认',
        displayId: (item && (item.cveId || item.trackingId)) || '未分配编号'
      });
    },
    onTap() {
      const id = this.properties.item && this.properties.item.id;
      if (!id) return;
      this.triggerEvent('select', { id });
    }
  }
});
