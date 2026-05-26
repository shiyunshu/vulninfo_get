const http = require('./request');

function queryString(params) {
  const pairs = [];
  Object.keys(params || {}).forEach((key) => {
    const value = params[key];
    if (value !== undefined && value !== null && value !== '') {
      pairs.push(`${encodeURIComponent(key)}=${encodeURIComponent(value)}`);
    }
  });
  return pairs.length ? `?${pairs.join('&')}` : '';
}

module.exports = {
  health() {
    return http.get('/api/v1/health');
  },
  hotVulnerabilities() {
    return http.get('/api/v1/hot-vulnerabilities');
  },
  vulnerabilities(params) {
    return http.get(`/api/v1/vulnerabilities${queryString(params)}`);
  },
  vulnerabilityDetail(id) {
    return http.get(`/api/v1/vulnerabilities/${id}`);
  },
  vulnerabilityPoc(id) {
    return http.get(`/api/v1/vulnerabilities/${id}/poc`);
  },
  search(q) {
    return http.get(`/api/v1/search${queryString({ q })}`);
  },
  login(data) {
    return http.post('/api/v1/wechat/login', data);
  },
  favorites() {
    return http.get('/api/v1/favorites');
  },
  addFavorite(vulnerabilityId) {
    return http.post('/api/v1/favorites', { vulnerabilityId });
  },
  removeFavorite(id) {
    return http.del(`/api/v1/favorites/${id}`);
  },
  subscriptions() {
    return http.get('/api/v1/subscriptions');
  },
  addSubscription(data) {
    return http.post('/api/v1/subscriptions', data);
  },
  removeSubscription(id) {
    return http.del(`/api/v1/subscriptions/${id}`);
  }
};
