const config = require('./config');

function request(options) {
  const app = getApp();
  const token = app.globalData.token || wx.getStorageSync('token');
  const header = Object.assign(
    {
      'content-type': 'application/json'
    },
    options.header || {}
  );

  if (token) {
    header.Authorization = `Bearer ${token}`;
  }

  return new Promise((resolve, reject) => {
    wx.request({
      url: `${config.apiBaseUrl}${options.url}`,
      method: options.method || 'GET',
      data: options.data || {},
      header,
      timeout: config.requestTimeout,
      success(res) {
        const body = res.data || {};
        if (res.statusCode >= 200 && res.statusCode < 300 && body.code === 0) {
          resolve(body.data);
          return;
        }
        const message = body.message || '请求失败';
        wx.showToast({ title: message, icon: 'none' });
        reject(new Error(message));
      },
      fail(err) {
        wx.showToast({ title: '无法连接后端服务', icon: 'none' });
        reject(err);
      }
    });
  });
}

function get(url, data, options) {
  return request(Object.assign({}, options, { url, data, method: 'GET' }));
}

function post(url, data, options) {
  return request(Object.assign({}, options, { url, data, method: 'POST' }));
}

function put(url, data, options) {
  return request(Object.assign({}, options, { url, data, method: 'PUT' }));
}

function del(url, data, options) {
  return request(Object.assign({}, options, { url, data, method: 'DELETE' }));
}

module.exports = {
  request,
  get,
  post,
  put,
  del
};
