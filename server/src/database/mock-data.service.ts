import { Injectable, NotFoundException } from '@nestjs/common';
import {
  AffectedProduct,
  PocInfo,
  PocSource,
  PocSourceContent,
  PocStatus,
  ReferenceLink,
  Severity,
  SourcePlatform,
  Vulnerability,
} from '../common/types';

interface ListQuery {
  keyword?: string;
  severity?: Severity;
  pocStatus?: PocStatus;
  source?: SourcePlatform;
  hasCve?: string | boolean;
  payloadDetected?: string | boolean;
  vulnType?: string;
  sort?: string;
  page?: number;
  pageSize?: number;
}

@Injectable()
export class MockDataService {
  private favorites = new Set<string>();
  private subscriptions = [
    {
      id: 'sub_001',
      userId: 'user_demo',
      type: 'product',
      value: 'Spring',
      enabled: true,
      createdAt: new Date().toISOString(),
    },
  ];

  readonly vulnerabilities: Vulnerability[] = [
    {
      id: 'vuln_001',
      cveId: 'CVE-2026-10001',
      trackingId: 'VULN-2026-0001',
      hasCve: true,
      title: 'Spring Framework 远程代码执行漏洞 PoC 公开',
      summary: '多个安全团队公开了 Spring Framework 远程代码执行漏洞复现信息和检测脚本。',
      description: '攻击者在特定配置下可构造请求触发远程代码执行。平台已聚合 GitHub PoC、公众号分析和微博线索。',
      severity: 'critical',
      cvssScore: 9.8,
      cvssVector: 'CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H',
      vulnType: 'RCE',
      exploitStatus: 'public',
      patchStatus: 'published',
      pocStatus: 'verified',
      payloadDetected: true,
      heatScore: 96,
      sourceTypes: ['github', 'wechat_mp', 'weibo'],
      publishedAt: '2026-05-18T09:00:00.000Z',
      updatedAt: '2026-05-19T05:00:00.000Z',
      status: 'published',
    },
    {
      id: 'vuln_002',
      cveId: 'CVE-2026-10002',
      trackingId: 'VULN-2026-0002',
      hasCve: true,
      title: 'Nginx 模块越界读取漏洞检测模板发布',
      summary: 'GitHub 出现 Nuclei 检测模板，微博多个账号转发影响版本。',
      description: '漏洞可能导致敏感信息泄露，PoC 当前为检测模板类型。',
      severity: 'high',
      cvssScore: 8.1,
      cvssVector: 'CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:L/A:N',
      vulnType: 'Information Disclosure',
      exploitStatus: 'suspected',
      patchStatus: 'published',
      pocStatus: 'public',
      payloadDetected: false,
      heatScore: 78,
      sourceTypes: ['github', 'weibo'],
      publishedAt: '2026-05-17T12:20:00.000Z',
      updatedAt: '2026-05-18T02:00:00.000Z',
      status: 'published',
    },
    {
      id: 'vuln_003',
      cveId: 'CVE-2026-10003',
      trackingId: 'VULN-2026-0003',
      hasCve: true,
      title: 'OpenSSL 拒绝服务漏洞复现说明',
      summary: '微信公众号和微信用户公开信息发布复现条件和缓解建议，暂未确认可执行 PoC。',
      description: '攻击者可通过异常握手流程触发服务异常，当前 PoC 状态为疑似公开；其他微信用户公开分享了复现截图线索，默认待审核处理。',
      severity: 'medium',
      cvssScore: 6.5,
      cvssVector: 'CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H',
      vulnType: 'DoS',
      exploitStatus: 'suspected',
      patchStatus: 'published',
      pocStatus: 'suspected',
      payloadDetected: false,
      heatScore: 63,
      sourceTypes: ['wechat_mp', 'wechat_user'],
      publishedAt: '2026-05-16T08:30:00.000Z',
      updatedAt: '2026-05-16T10:00:00.000Z',
      status: 'published',
    },
    {
      id: 'vuln_004',
      cveId: 'CVE-2026-10004',
      trackingId: 'VULN-2026-0004',
      hasCve: true,
      title: '某 CMS SQL 注入漏洞利用脚本传播',
      summary: 'GitHub 仓库包含利用脚本，后台默认仅展示摘要并等待审核。',
      description: '漏洞影响某 CMS 多个旧版本，PoC 风险等级高，需管理员审核后调整展示级别。',
      severity: 'high',
      cvssScore: 8.8,
      cvssVector: 'CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:H',
      vulnType: 'SQL Injection',
      exploitStatus: 'public',
      patchStatus: 'unknown',
      pocStatus: 'public',
      payloadDetected: true,
      heatScore: 81,
      sourceTypes: ['github'],
      publishedAt: '2026-05-15T15:10:00.000Z',
      updatedAt: '2026-05-15T16:40:00.000Z',
      status: 'published',
    },
    {
      id: 'vuln_005',
      cveId: 'CVE-2026-10005',
      trackingId: 'VULN-2026-0005',
      hasCve: true,
      title: 'Windows Server 权限提升漏洞技术细节公开',
      summary: '微博出现技术讨论，暂未发现公开 PoC。',
      description: '本漏洞需要本地权限，平台保留线索并持续跟踪。',
      severity: 'high',
      cvssScore: 7.8,
      cvssVector: 'CVSS:3.1/AV:L/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:H',
      vulnType: 'Privilege Escalation',
      exploitStatus: 'unknown',
      patchStatus: 'published',
      pocStatus: 'unknown',
      payloadDetected: false,
      heatScore: 55,
      sourceTypes: ['weibo', 'official'],
      publishedAt: '2026-05-14T11:00:00.000Z',
      updatedAt: '2026-05-14T11:00:00.000Z',
      status: 'published',
    },
    {
      id: 'vuln_006',
      cveId: '',
      trackingId: 'VULN-2026-0006',
      hasCve: false,
      title: '无 CVE OA 文件上传漏洞 PoC 和 payload 公开',
      summary: '微信用户公开信息和 GitHub 仓库披露了某 OA 文件上传漏洞的验证步骤和 payload 摘要，漏洞暂未分配 CVE。',
      description: '该漏洞暂未分配 CVE。平台已生成内部跟踪编号，并按 PoC / payload 分级策略保存来源、摘要和审核状态。',
      severity: 'high',
      cvssScore: 8.6,
      cvssVector: 'CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:L',
      vulnType: 'File Upload',
      exploitStatus: 'public',
      patchStatus: 'unknown',
      pocStatus: 'public',
      payloadDetected: true,
      heatScore: 74,
      sourceTypes: ['wechat_user', 'github'],
      publishedAt: '2026-05-19T06:40:00.000Z',
      updatedAt: '2026-05-19T08:20:00.000Z',
      status: 'published',
    },
  ];

  readonly affectedProducts: AffectedProduct[] = [
    { id: 'ap_001', vulnerabilityId: 'vuln_001', vendor: 'VMware Tanzu', product: 'Spring Framework', affectedVersions: '6.0.x < 6.0.22, 6.1.x < 6.1.9', fixedVersions: '6.0.22, 6.1.9' },
    { id: 'ap_002', vulnerabilityId: 'vuln_002', vendor: 'Nginx', product: 'Nginx third-party module', affectedVersions: '1.22.x - 1.25.x', fixedVersions: '1.25.6' },
    { id: 'ap_003', vulnerabilityId: 'vuln_003', vendor: 'OpenSSL', product: 'OpenSSL', affectedVersions: '3.0.x, 3.1.x', fixedVersions: '3.0.14, 3.1.6' },
    { id: 'ap_004', vulnerabilityId: 'vuln_004', vendor: 'ExampleCMS', product: 'ExampleCMS', affectedVersions: '< 4.8.2', fixedVersions: '4.8.2' },
    { id: 'ap_005', vulnerabilityId: 'vuln_005', vendor: 'Microsoft', product: 'Windows Server', affectedVersions: '2019, 2022', fixedVersions: '2026-05 security update' },
    { id: 'ap_006', vulnerabilityId: 'vuln_006', vendor: 'Unknown Vendor', product: 'OA System', affectedVersions: 'unknown versions before 2026-05 patch', fixedVersions: 'not published' },
  ];

  readonly references: ReferenceLink[] = [
    { id: 'ref_001', vulnerabilityId: 'vuln_001', title: 'GitHub PoC Repository', url: 'https://github.com/trending', sourceType: 'github', trusted: false },
    { id: 'ref_002', vulnerabilityId: 'vuln_001', title: '公众号分析文章', url: 'https://mp.weixin.qq.com/', sourceType: 'wechat_mp', trusted: true },
    { id: 'ref_003', vulnerabilityId: 'vuln_002', title: 'Nuclei Templates', url: 'https://github.com/projectdiscovery/nuclei-templates', sourceType: 'github', trusted: false },
    { id: 'ref_004', vulnerabilityId: 'vuln_003', title: 'OpenSSL Advisory', url: 'https://www.openssl.org/news/vulnerabilities.html', sourceType: 'official', trusted: true },
    { id: 'ref_005', vulnerabilityId: 'vuln_003', title: '微信用户公开复现截图线索', url: 'https://weixin.qq.com/', sourceType: 'wechat_user', trusted: false },
    { id: 'ref_006', vulnerabilityId: 'vuln_006', title: '微信用户公开 payload 线索', url: 'https://weixin.qq.com/', sourceType: 'wechat_user', trusted: false },
  ];

  readonly pocs: PocInfo[] = [
    {
      id: 'poc_001',
      vulnerabilityId: 'vuln_001',
      sourceContentId: 'content_001',
      pocStatus: 'verified',
      pocType: 'repo',
      pocLanguage: 'Python',
      pocSummary: 'GitHub 仓库提供验证脚本和请求样例，平台仅公开摘要和来源。',
      pocContent: 'redacted: full PoC requires authorized security role',
      payloadDetected: true,
      payloadSummary: '包含用于验证远程代码执行触发条件的请求样例摘要，完整 payload 仅授权可见。',
      payloadContent: 'redacted: full payload requires authorized security role',
      pocSourceUrl: 'https://github.com/example/CVE-2026-10001-poc',
      pocAuthor: 'example-team',
      pocHash: 'hash_poc_001',
      githubRepo: 'https://github.com/example/CVE-2026-10001-poc',
      githubStars: 328,
      verifyStatus: 'passed',
      riskLevel: 'high',
      displayLevel: 'public_summary',
      reviewedBy: 'admin_demo',
      reviewedAt: '2026-05-19T04:00:00.000Z',
      publishedAt: '2026-05-18T10:00:00.000Z',
    },
    {
      id: 'poc_002',
      vulnerabilityId: 'vuln_002',
      sourceContentId: 'content_002',
      pocStatus: 'public',
      pocType: 'nuclei',
      pocLanguage: 'YAML',
      pocSummary: '公开 Nuclei 检测模板，可用于验证版本是否受影响。',
      pocContent: 'redacted: template is visible to authorized users only',
      payloadDetected: false,
      pocSourceUrl: 'https://github.com/example/nuclei-templates/blob/main/http/cves/2026/CVE-2026-10002.yaml',
      pocAuthor: 'template-author',
      pocHash: 'hash_poc_002',
      githubRepo: 'https://github.com/example/nuclei-templates',
      githubFilePath: 'http/cves/2026/CVE-2026-10002.yaml',
      githubStars: 2048,
      verifyStatus: 'unverified',
      riskLevel: 'medium',
      displayLevel: 'public_summary',
      publishedAt: '2026-05-17T13:00:00.000Z',
    },
    {
      id: 'poc_003',
      vulnerabilityId: 'vuln_004',
      sourceContentId: 'content_004',
      pocStatus: 'public',
      pocType: 'script',
      pocLanguage: 'Python',
      pocSummary: '仓库包含可执行利用脚本，默认仅展示来源和摘要。',
      pocContent: 'redacted: high risk exploit script',
      payloadDetected: true,
      payloadSummary: '包含 SQL 注入验证 payload 摘要，完整内容仅后台或授权安全人员可见。',
      payloadContent: 'redacted: high risk SQL injection payload',
      pocSourceUrl: 'https://github.com/example/examplecms-sqli',
      pocAuthor: 'researcher',
      pocHash: 'hash_poc_003',
      githubRepo: 'https://github.com/example/examplecms-sqli',
      githubStars: 41,
      verifyStatus: 'unverified',
      riskLevel: 'high',
      displayLevel: 'admin_only',
      publishedAt: '2026-05-15T15:20:00.000Z',
    },
    {
      id: 'poc_004',
      vulnerabilityId: 'vuln_006',
      sourceContentId: 'content_004',
      pocStatus: 'public',
      pocType: 'http',
      pocLanguage: 'HTTP',
      pocSummary: '无 CVE 漏洞包含公开验证步骤和文件上传 PoC 摘要，平台已生成内部跟踪编号。',
      pocContent: 'redacted: no-CVE upload PoC requires authorization',
      payloadDetected: true,
      payloadSummary: '包含文件上传验证 payload 的结构化摘要，不展示可直接复制执行的请求体。',
      payloadContent: 'redacted: no-CVE file upload payload',
      noCveReason: 'unassigned',
      pocSourceUrl: 'https://weixin.example/public/post/no-cve-oa-upload-payload',
      pocAuthor: 'wechat-public-user',
      pocHash: 'hash_poc_004',
      verifyStatus: 'unverified',
      riskLevel: 'high',
      displayLevel: 'public_summary',
      publishedAt: '2026-05-19T06:45:00.000Z',
    },
  ];

  readonly pocSources: PocSource[] = [
    {
      id: 'src_001',
      platform: 'github',
      sourceType: 'github_search_rule',
      sourceName: 'CVE PoC Search',
      sourceId: 'github_search_cve_poc',
      sourceUrl: 'https://github.com/search?q=CVE+PoC',
      trustLevel: 'medium',
      enabled: true,
      crawlInterval: 15,
      includeKeywords: ['CVE', 'PoC', 'exploit', 'nuclei'],
      excludeKeywords: ['toy', 'demo-only'],
      githubLanguageFilter: 'Python',
      githubMinStars: 1,
      onlyWithPoc: true,
      lastCrawledAt: '2026-05-19T07:50:00.000Z',
    },
    {
      id: 'src_002',
      platform: 'wechat_mp',
      sourceType: 'wechat_mp_account',
      sourceName: '安全研究公众号',
      sourceId: 'mp_security_demo',
      sourceUrl: 'https://mp.weixin.qq.com/',
      trustLevel: 'high',
      enabled: true,
      crawlInterval: 30,
      includeKeywords: ['漏洞', 'PoC', '复现', 'CVE'],
      excludeKeywords: ['招聘'],
      onlyWithPoc: true,
      lastCrawledAt: '2026-05-19T07:40:00.000Z',
    },
    {
      id: 'src_003',
      platform: 'weibo',
      sourceType: 'weibo_keyword',
      sourceName: '微博 PoC 关键词',
      sourceId: 'weibo_keyword_poc',
      sourceUrl: 'https://weibo.com/search',
      trustLevel: 'medium',
      enabled: true,
      crawlInterval: 20,
      includeKeywords: ['CVE', 'PoC', '漏洞复现'],
      excludeKeywords: ['广告'],
      onlyWithPoc: true,
      lastCrawledAt: '2026-05-19T07:45:00.000Z',
    },
    {
      id: 'src_004',
      platform: 'wechat_user',
      sourceType: 'wechat_public_user_keyword',
      sourceName: '微信用户公开 PoC 线索',
      sourceId: 'wechat_user_public_poc',
      sourceUrl: 'https://weixin.example/public/search',
      trustLevel: 'low',
      enabled: true,
      crawlInterval: 30,
      includeKeywords: ['CVE', 'PoC', '漏洞利用', '复现截图', 'payload'],
      excludeKeywords: ['私聊', '群聊', '通讯录', '手机号'],
      onlyWithPoc: true,
      lastCrawledAt: '2026-05-19T07:35:00.000Z',
    },
  ];

  readonly pocSourceContents: PocSourceContent[] = [
    {
      id: 'content_001',
      sourceId: 'src_001',
      platform: 'github',
      contentType: 'GitHub 仓库',
      title: 'CVE-2026-10001 PoC',
      content: 'README contains CVE-2026-10001 PoC and verification steps.',
      originalUrl: 'https://github.com/example/CVE-2026-10001-poc',
      author: 'example-team',
      publishedAt: '2026-05-18T10:00:00.000Z',
      crawledAt: '2026-05-19T07:50:00.000Z',
      githubRepo: 'https://github.com/example/CVE-2026-10001-poc',
      githubStars: 328,
      githubForks: 52,
      githubLastCommitAt: '2026-05-18T18:00:00.000Z',
      matchedVulnerabilityId: 'vuln_001',
      matchedKeywords: ['CVE-2026-10001', 'PoC'],
      pocDetected: true,
      payloadDetected: true,
      contentHash: 'content_hash_001',
      status: 'imported',
    },
    {
      id: 'content_002',
      sourceId: 'src_001',
      platform: 'github',
      contentType: 'GitHub 文件',
      title: 'CVE-2026-10002 nuclei template',
      content: 'Nuclei template for CVE-2026-10002 detection.',
      originalUrl: 'https://github.com/example/nuclei-templates/blob/main/http/cves/2026/CVE-2026-10002.yaml',
      author: 'template-author',
      publishedAt: '2026-05-17T13:00:00.000Z',
      crawledAt: '2026-05-19T07:50:00.000Z',
      githubRepo: 'https://github.com/example/nuclei-templates',
      githubFilePath: 'http/cves/2026/CVE-2026-10002.yaml',
      githubStars: 2048,
      githubForks: 410,
      githubLastCommitAt: '2026-05-17T13:30:00.000Z',
      matchedVulnerabilityId: 'vuln_002',
      matchedKeywords: ['CVE-2026-10002', 'nuclei'],
      pocDetected: true,
      payloadDetected: false,
      contentHash: 'content_hash_002',
      status: 'imported',
    },
    {
      id: 'content_003',
      sourceId: 'src_004',
      platform: 'wechat_user',
      contentType: '微信用户公开信息',
      title: 'OpenSSL CVE-2026-10003 复现截图线索',
      content: '公开信息提到 CVE-2026-10003 复现步骤、异常握手触发条件和截图证明，未包含完整可执行利用代码。',
      originalUrl: 'https://weixin.example/public/post/openssl-cve-2026-10003',
      author: '微信公开用户',
      publishedAt: '2026-05-16T09:10:00.000Z',
      crawledAt: '2026-05-19T07:35:00.000Z',
      matchedVulnerabilityId: 'vuln_003',
      matchedKeywords: ['CVE-2026-10003', '复现截图', 'PoC'],
      pocDetected: true,
      payloadDetected: false,
      contentHash: 'content_hash_003',
      status: 'review_required',
    },
    {
      id: 'content_004',
      sourceId: 'src_004',
      platform: 'wechat_user',
      contentType: '微信用户公开信息',
      title: '无 CVE OA 文件上传漏洞 payload 线索',
      content: '公开信息未提到 CVE，但包含 OA 文件上传漏洞验证步骤、payload 摘要和利用截图。',
      originalUrl: 'https://weixin.example/public/post/no-cve-oa-upload-payload',
      author: '微信公开用户',
      publishedAt: '2026-05-19T06:45:00.000Z',
      crawledAt: '2026-05-19T08:20:00.000Z',
      matchedVulnerabilityId: 'vuln_006',
      matchedKeywords: ['无 CVE', 'PoC', 'payload', '文件上传'],
      pocDetected: true,
      payloadDetected: true,
      contentHash: 'content_hash_004',
      status: 'review_required',
    },
  ];

  listVulnerabilities(query: ListQuery) {
    const page = Number(query.page ?? 1);
    const pageSize = Number(query.pageSize ?? 20);
    const keyword = query.keyword?.toLowerCase();

    let items = this.vulnerabilities.filter((item) => item.status === 'published');
    if (keyword) {
      items = items.filter((item) =>
        [item.title, item.summary, item.description, item.cveId, item.trackingId, item.vulnType]
          .join(' ')
          .toLowerCase()
          .includes(keyword),
      );
    }
    if (query.severity) {
      items = items.filter((item) => item.severity === query.severity);
    }
    if (query.pocStatus) {
      items = items.filter((item) => item.pocStatus === query.pocStatus);
    }
    if (query.hasCve !== undefined) {
      items = items.filter((item) => String(item.hasCve) === String(query.hasCve));
    }
    if (query.payloadDetected !== undefined) {
      items = items.filter((item) => String(item.payloadDetected) === String(query.payloadDetected));
    }
    if (query.source) {
      items = items.filter((item) => item.sourceTypes.includes(query.source as SourcePlatform));
    }
    if (query.vulnType) {
      items = items.filter((item) =>
        item.vulnType.toLowerCase().includes(String(query.vulnType).toLowerCase()),
      );
    }

    items = [...items].sort((a, b) => {
      if (query.sort === 'cvss_score') return b.cvssScore - a.cvssScore;
      if (query.sort === 'heat') return b.heatScore - a.heatScore;
      return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
    });

    const total = items.length;
    const start = (page - 1) * pageSize;
    return {
      items: items.slice(start, start + pageSize).map((item) => this.toListItem(item)),
      page,
      pageSize,
      total,
    };
  }

  getVulnerability(id: string) {
    const item = this.vulnerabilities.find((vulnerability) => vulnerability.id === id);
    if (!item) throw new NotFoundException('Vulnerability not found');
    return {
      ...item,
      affectedProducts: this.affectedProducts.filter((product) => product.vulnerabilityId === id),
      references: this.references.filter((reference) => reference.vulnerabilityId === id),
      favorite: this.favorites.has(id),
    };
  }

  getHotVulnerabilities() {
    return [...this.vulnerabilities]
      .filter((item) => item.status === 'published')
      .sort((a, b) => b.heatScore - a.heatScore)
      .slice(0, 5)
      .map((item) => this.toListItem(item));
  }

  getPocs(vulnerabilityId: string, role = 'guest') {
    const items = this.pocs
      .filter((poc) => poc.vulnerabilityId === vulnerabilityId)
      .map((poc) => this.toPublicPoc(poc, role));
    const status = this.vulnerabilities.find((item) => item.id === vulnerabilityId)?.pocStatus ?? 'unknown';
    return {
      pocStatus: status,
      displayLevel: role === 'security' || role === 'admin' ? 'authorized_visible' : 'public_summary',
      items,
    };
  }

  search(keyword = '') {
    return this.listVulnerabilities({
      keyword,
      sort: keyword.toUpperCase().startsWith('CVE-') ? 'published_at' : 'heat',
      page: 1,
      pageSize: 20,
    });
  }

  addFavorite(vulnerabilityId: string) {
    this.getVulnerability(vulnerabilityId);
    this.favorites.add(vulnerabilityId);
    return { id: vulnerabilityId, vulnerabilityId, createdAt: new Date().toISOString() };
  }

  removeFavorite(id: string) {
    this.favorites.delete(id);
    return { deleted: true };
  }

  listFavorites() {
    return Array.from(this.favorites)
      .map((id) => this.vulnerabilities.find((item) => item.id === id))
      .filter(Boolean)
      .map((item) => this.toListItem(item as Vulnerability));
  }

  listSubscriptions() {
    return this.subscriptions;
  }

  addSubscription(body: { type: string; value: string }) {
    const item = {
      id: `sub_${Date.now()}`,
      userId: 'user_demo',
      type: body.type,
      value: body.value,
      enabled: true,
      createdAt: new Date().toISOString(),
    };
    this.subscriptions.push(item);
    return item;
  }

  removeSubscription(id: string) {
    this.subscriptions = this.subscriptions.filter((item) => item.id !== id);
    return { deleted: true };
  }

  listPocSources() {
    return this.pocSources;
  }

  addPocSource(body: Partial<PocSource>) {
    const item: PocSource = {
      id: `src_${Date.now()}`,
      platform: body.platform ?? 'github',
      sourceType: body.sourceType ?? 'github_search_rule',
      sourceName: body.sourceName ?? 'Untitled source',
      sourceId: body.sourceId ?? `source_${Date.now()}`,
      sourceUrl: body.sourceUrl ?? '',
      trustLevel: body.trustLevel ?? 'medium',
      enabled: body.enabled ?? true,
      crawlInterval: body.crawlInterval ?? 15,
      includeKeywords: body.includeKeywords ?? ['CVE', 'PoC'],
      excludeKeywords: body.excludeKeywords ?? [],
      githubLanguageFilter: body.githubLanguageFilter,
      githubMinStars: body.githubMinStars,
      onlyWithPoc: body.onlyWithPoc ?? true,
      lastCrawledAt: undefined,
    };
    this.pocSources.push(item);
    return item;
  }

  updatePocSource(id: string, body: Partial<PocSource>) {
    const index = this.pocSources.findIndex((item) => item.id === id);
    if (index < 0) throw new NotFoundException('PoC source not found');
    this.pocSources[index] = { ...this.pocSources[index], ...body };
    return this.pocSources[index];
  }

  listPocSourceContents(query: { platform?: SourcePlatform; pocDetected?: string; status?: string }) {
    let items = [...this.pocSourceContents];
    if (query.platform) items = items.filter((item) => item.platform === query.platform);
    if (query.pocDetected !== undefined) {
      items = items.filter((item) => String(item.pocDetected) === String(query.pocDetected));
    }
    if (query.status) items = items.filter((item) => item.status === query.status);
    return { items, page: 1, pageSize: items.length, total: items.length };
  }

  listAdminPocs() {
    return { items: this.pocs, page: 1, pageSize: this.pocs.length, total: this.pocs.length };
  }

  updatePoc(id: string, body: Partial<PocInfo>) {
    const index = this.pocs.findIndex((item) => item.id === id);
    if (index < 0) throw new NotFoundException('PoC not found');
    this.pocs[index] = { ...this.pocs[index], ...body };
    return this.pocs[index];
  }

  reviewPoc(id: string, body: Partial<PocInfo> & { reviewComment?: string }) {
    return this.updatePoc(id, {
      pocStatus: body.pocStatus,
      riskLevel: body.riskLevel,
      displayLevel: body.displayLevel,
      reviewedBy: 'admin_demo',
      reviewedAt: new Date().toISOString(),
    });
  }

  simulateCollect() {
    return {
      taskId: `task_${Date.now()}`,
      status: 'success',
      sources: this.pocSources.filter((source) => source.enabled).length,
      imported: this.pocSourceContents.length,
      pocDetected: this.pocSourceContents.filter((item) => item.pocDetected).length,
      payloadDetected: this.pocSourceContents.filter((item) => item.payloadDetected).length,
    };
  }

  private toListItem(item: Vulnerability) {
    return {
      ...item,
      affectedProducts: this.affectedProducts
        .filter((product) => product.vulnerabilityId === item.id)
        .map((product) => `${product.vendor} ${product.product}`),
    };
  }

  private toPublicPoc(poc: PocInfo, role: string) {
    const canViewFull =
      (role === 'security' || role === 'admin') && poc.displayLevel === 'authorized_visible';
    const result: Record<string, unknown> = {
      id: poc.id,
      source: this.pocSourceContents.find((content) => content.id === poc.sourceContentId)?.platform ?? 'github',
      sourceUrl: poc.pocSourceUrl,
      author: poc.pocAuthor,
      summary: poc.pocSummary,
      pocType: poc.pocType,
      language: poc.pocLanguage,
      payloadDetected: poc.payloadDetected,
      payloadSummary: poc.payloadSummary,
      noCveReason: poc.noCveReason,
      riskLevel: poc.riskLevel,
      displayLevel: poc.displayLevel,
      githubRepo: poc.githubRepo,
      githubStars: poc.githubStars,
      publishedAt: poc.publishedAt,
    };
    if (canViewFull) {
      result.content = poc.pocContent;
      result.payloadContent = poc.payloadContent;
    }
    return result;
  }
}
