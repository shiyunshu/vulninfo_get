const format = require('../../utils/format');

Component({
  properties: {
    status: {
      type: String,
      value: 'unknown'
    }
  },
  data: {
    text: '未知'
  },
  observers: {
    status(value) {
      this.setData({ text: format.pocStatusText(value) });
    }
  },
  lifetimes: {
    attached() {
      this.setData({ text: format.pocStatusText(this.properties.status) });
    }
  }
});
