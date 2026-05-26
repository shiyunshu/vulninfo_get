export type Severity = 'critical' | 'high' | 'medium' | 'low';
export type PocStatus = 'unknown' | 'suspected' | 'public' | 'verified' | 'false_positive';
export type SourcePlatform = 'wechat_mp' | 'wechat_user' | 'weibo' | 'github' | 'official';

export interface AffectedProduct {
  id: string;
  vulnerabilityId: string;
  vendor: string;
  product: string;
  affectedVersions: string;
  fixedVersions: string;
}

export interface ReferenceLink {
  id: string;
  vulnerabilityId: string;
  title: string;
  url: string;
  sourceType: string;
  trusted: boolean;
}

export interface Vulnerability {
  id: string;
  cveId?: string;
  trackingId: string;
  hasCve: boolean;
  cnvdId?: string;
  cnnvdId?: string;
  title: string;
  summary: string;
  description: string;
  severity: Severity;
  cvssScore: number;
  cvssVector: string;
  vulnType: string;
  exploitStatus: string;
  patchStatus: string;
  pocStatus: PocStatus;
  payloadDetected: boolean;
  heatScore: number;
  sourceTypes: SourcePlatform[];
  publishedAt: string;
  updatedAt: string;
  status: 'draft' | 'published' | 'offline';
}

export interface PocInfo {
  id: string;
  vulnerabilityId: string;
  sourceContentId: string;
  pocStatus: PocStatus;
  pocType: string;
  pocLanguage: string;
  pocSummary: string;
  pocContent: string;
  payloadDetected: boolean;
  payloadSummary?: string;
  payloadContent?: string;
  noCveReason?: 'unassigned' | 'source_not_disclosed' | 'vendor_internal' | 'unknown';
  pocSourceUrl: string;
  pocAuthor: string;
  pocHash: string;
  githubRepo?: string;
  githubFilePath?: string;
  githubStars?: number;
  verifyStatus: 'unverified' | 'verifying' | 'passed' | 'failed';
  riskLevel: 'low' | 'medium' | 'high';
  displayLevel: 'public_summary' | 'login_visible' | 'authorized_visible' | 'admin_only';
  reviewedBy?: string;
  reviewedAt?: string;
  publishedAt: string;
}

export interface PocSource {
  id: string;
  platform: SourcePlatform;
  sourceType: string;
  sourceName: string;
  sourceId: string;
  sourceUrl: string;
  trustLevel: 'high' | 'medium' | 'low' | 'blocked';
  enabled: boolean;
  crawlInterval: number;
  includeKeywords: string[];
  excludeKeywords: string[];
  githubLanguageFilter?: string;
  githubMinStars?: number;
  onlyWithPoc: boolean;
  lastCrawledAt?: string;
}

export interface PocSourceContent {
  id: string;
  sourceId: string;
  platform: SourcePlatform;
  contentType: string;
  title: string;
  content: string;
  originalUrl: string;
  author: string;
  publishedAt: string;
  crawledAt: string;
  githubRepo?: string;
  githubFilePath?: string;
  githubStars?: number;
  githubForks?: number;
  githubLastCommitAt?: string;
  matchedVulnerabilityId?: string;
  matchedKeywords: string[];
  pocDetected: boolean;
  payloadDetected: boolean;
  contentHash: string;
  status: 'pending' | 'imported' | 'ignored' | 'review_required';
}
