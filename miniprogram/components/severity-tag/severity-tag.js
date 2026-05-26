const format = require('../../utils/format');

Component({
  properties: {
    level: {
      type: String,
      value: 'low'
    }
  },
  data: {
    text: '未知'
  },
  observers: {
    level(value) {
      this.setData({ text: format.severityText(value) });
    }
  },
  lifetimes: {
    attached() {
      this.setData({ text: format.severityText(this.properties.level) });
    }
  }
});
