function severityText(value) {
  const map = {
    critical: '严重',
    high: '高危',
    medium: '中危',
    low: '低危'
  };
  return map[value] || '未知';
}

function pocStatusText(value) {
  const map = {
    unknown: '未知',
    suspected: '疑似 PoC',
    public: 'PoC 已公开',
    verified: 'PoC 已验证',
    false_positive: '误报'
  };
  return map[value] || '未知';
}

function dateText(value) {
  if (!value) return '';
  return String(value).replace('T', ' ').slice(0, 16);
}

module.exports = {
  severityText,
  pocStatusText,
  dateText
};
