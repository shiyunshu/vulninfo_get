import { NotFoundException } from '@nestjs/common';
import { MockDataService } from './mock-data.service';

describe('MockDataService', () => {
  let service: MockDataService;

  beforeEach(() => {
    service = new MockDataService();
  });

  it('filters vulnerabilities by GitHub source and public PoC status', () => {
    const result = service.listVulnerabilities({
      source: 'github',
      pocStatus: 'public',
      page: 1,
      pageSize: 10,
    });

    expect(result.total).toBeGreaterThan(0);
    expect(result.items.every((item) => item.sourceTypes.includes('github'))).toBe(true);
    expect(result.items.every((item) => item.pocStatus === 'public')).toBe(true);
  });

  it('returns vulnerability detail with affected products and references', () => {
    const detail = service.getVulnerability('vuln_001');

    expect(detail.cveId).toBe('CVE-2026-10001');
    expect(detail.affectedProducts.length).toBeGreaterThan(0);
    expect(detail.references.some((item) => item.sourceType === 'github')).toBe(true);
  });

  it('filters vulnerabilities by public WeChat user source', () => {
    const result = service.listVulnerabilities({
      source: 'wechat_user',
      page: 1,
      pageSize: 10,
    });

    expect(result.total).toBeGreaterThan(0);
    expect(result.items.every((item) => item.sourceTypes.includes('wechat_user'))).toBe(true);
  });

  it('collects no-CVE vulnerabilities when PoC and payload exist', () => {
    const result = service.listVulnerabilities({
      hasCve: false,
      payloadDetected: true,
      page: 1,
      pageSize: 10,
    });

    expect(result.total).toBe(1);
    expect(result.items[0].trackingId).toBe('VULN-2026-0006');
    expect(result.items[0].cveId).toBe('');
    expect(result.items[0].payloadDetected).toBe(true);
  });

  it('does not expose full PoC content to guest users', () => {
    const result = service.getPocs('vuln_001', 'guest');

    expect(result.items.length).toBe(1);
    expect(result.items[0].summary).toContain('GitHub');
    expect(result.items[0]).not.toHaveProperty('content');
    expect(result.items[0]).not.toHaveProperty('payloadContent');
  });

  it('exposes full PoC content only to authorized roles and display level', () => {
    service.reviewPoc('poc_001', {
      displayLevel: 'authorized_visible',
      pocStatus: 'verified',
      riskLevel: 'high',
    });

    const result = service.getPocs('vuln_001', 'security');

    expect(result.items[0]).toHaveProperty('content');
  });

  it('supports favorite add, list and remove workflow', () => {
    service.addFavorite('vuln_001');
    expect(service.listFavorites()).toHaveLength(1);

    service.removeFavorite('vuln_001');
    expect(service.listFavorites()).toHaveLength(0);
  });

  it('throws when a vulnerability does not exist', () => {
    expect(() => service.getVulnerability('missing')).toThrow(NotFoundException);
  });
});
