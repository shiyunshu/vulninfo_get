import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request = require('supertest');
import { AppModule } from '../src/app.module';
import { AllExceptionsFilter } from '../src/common/filters/all-exceptions.filter';
import { ResponseInterceptor } from '../src/common/interceptors/response.interceptor';

describe('VulnInfo API (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleRef.createNestApplication();
    app.useGlobalFilters(new AllExceptionsFilter());
    app.useGlobalInterceptors(new ResponseInterceptor());
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('GET /api/v1/health returns local readiness state', async () => {
    const response = await request(app.getHttpServer())
      .get('/api/v1/health')
      .expect(200);

    expect(response.body.code).toBe(0);
    expect(response.body.data.status).toBe('ok');
    expect(response.body.data.service).toBe('vulninfo-api');
  });

  it('GET /api/v1/vulnerabilities returns paged vulnerability data', async () => {
    const response = await request(app.getHttpServer())
      .get('/api/v1/vulnerabilities?page=1&pageSize=2&source=github')
      .expect(200);

    expect(response.body.code).toBe(0);
    expect(response.body.data.items).toHaveLength(2);
    expect(response.body.data.items[0].sourceTypes).toContain('github');
  });

  it('GET /api/v1/vulnerabilities/:id returns detail data', async () => {
    const response = await request(app.getHttpServer())
      .get('/api/v1/vulnerabilities/vuln_001')
      .expect(200);

    expect(response.body.data.cveId).toBe('CVE-2026-10001');
    expect(response.body.data.affectedProducts.length).toBeGreaterThan(0);
    expect(response.body.data.references.length).toBeGreaterThan(0);
  });

  it('GET /api/v1/vulnerabilities/:id/poc returns PoC summary without full content', async () => {
    const response = await request(app.getHttpServer())
      .get('/api/v1/vulnerabilities/vuln_001/poc')
      .expect(200);

    expect(response.body.data.pocStatus).toBe('verified');
    expect(response.body.data.items[0].githubRepo).toContain('github.com');
    expect(response.body.data.items[0].content).toBeUndefined();
  });

  it('GET /api/v1/search supports keyword search', async () => {
    const response = await request(app.getHttpServer())
      .get('/api/v1/search?q=Spring')
      .expect(200);

    expect(response.body.data.total).toBe(1);
    expect(response.body.data.items[0].title).toContain('Spring');
  });

  it('supports favorite create, list and delete workflow', async () => {
    await request(app.getHttpServer())
      .post('/api/v1/favorites')
      .send({ vulnerabilityId: 'vuln_001' })
      .expect(201);

    const listResponse = await request(app.getHttpServer())
      .get('/api/v1/favorites')
      .expect(200);
    expect(listResponse.body.data).toHaveLength(1);

    await request(app.getHttpServer())
      .delete('/api/v1/favorites/vuln_001')
      .expect(200);

    const emptyResponse = await request(app.getHttpServer())
      .get('/api/v1/favorites')
      .expect(200);
    expect(emptyResponse.body.data).toHaveLength(0);
  });

  it('keeps admin routes at /admin/v1 without /api prefix', async () => {
    const response = await request(app.getHttpServer())
      .get('/admin/v1/poc-sources')
      .expect(200);

    expect(response.body.data.some((item) => item.platform === 'github')).toBe(true);
    expect(response.body.data.some((item) => item.platform === 'wechat_user')).toBe(true);

    await request(app.getHttpServer())
      .get('/api/admin/v1/poc-sources')
      .expect(404);
  });

  it('supports filtering public WeChat user vulnerability intelligence', async () => {
    const response = await request(app.getHttpServer())
      .get('/api/v1/vulnerabilities?source=wechat_user')
      .expect(200);

    expect(response.body.data.total).toBeGreaterThan(0);
    expect(response.body.data.items[0].sourceTypes).toContain('wechat_user');
  });

  it('returns public WeChat user source contents for admin review', async () => {
    const response = await request(app.getHttpServer())
      .get('/admin/v1/poc-source-contents?platform=wechat_user')
      .expect(200);

    expect(response.body.data.total).toBeGreaterThan(0);
    expect(response.body.data.items[0].status).toBe('review_required');
  });

  it('supports no-CVE vulnerabilities with PoC and payload', async () => {
    const response = await request(app.getHttpServer())
      .get('/api/v1/vulnerabilities?hasCve=false&payloadDetected=true')
      .expect(200);

    expect(response.body.data.total).toBe(1);
    expect(response.body.data.items[0].trackingId).toBe('VULN-2026-0006');
    expect(response.body.data.items[0].cveId).toBe('');
  });

  it('returns payload summary but not payload content to guest users', async () => {
    const response = await request(app.getHttpServer())
      .get('/api/v1/vulnerabilities/vuln_006/poc')
      .expect(200);

    expect(response.body.data.items[0].payloadDetected).toBe(true);
    expect(response.body.data.items[0].payloadSummary).toContain('payload');
    expect(response.body.data.items[0].payloadContent).toBeUndefined();
  });

  it('supports PoC review and changes frontend display policy', async () => {
    const response = await request(app.getHttpServer())
      .post('/admin/v1/pocs/poc_003/review')
      .send({
        pocStatus: 'verified',
        riskLevel: 'high',
        displayLevel: 'public_summary',
        reviewComment: 'summary only',
      })
      .expect(201);

    expect(response.body.data.reviewedBy).toBe('admin_demo');
    expect(response.body.data.displayLevel).toBe('public_summary');
  });

  it('supports simulated collection task', async () => {
    const response = await request(app.getHttpServer())
      .post('/admin/v1/sync-tasks/run')
      .expect(201);

    expect(response.body.data.status).toBe('success');
    expect(response.body.data.pocDetected).toBeGreaterThan(0);
    expect(response.body.data.payloadDetected).toBeGreaterThan(0);
  });
});
