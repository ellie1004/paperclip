// NuGuNaAi mock data — shared by dev-mock Vite plugin and MSW handlers
// Keep in sync with ../../dev-mock.ts until consolidation lands.

export const COMPANY_ID = "company-nuguna";

export const MOCK_COMPANY = {
  id: COMPANY_ID,
  name: "NuGuNaAi",
  description: "누구나 AI로 성장한다 — AI 교육, 콘텐츠 제작, 연구/출판, 웹앱, 컨설팅",
  status: "active",
  pauseReason: null,
  pausedAt: null,
  issuePrefix: "NUG",
  issueCounter: 42,
  budgetMonthlyCents: 690000,
  spentMonthlyCents: 0,
  requireBoardApprovalForNewAgents: false,
  feedbackDataSharingEnabled: false,
  feedbackDataSharingConsentAt: null,
  feedbackDataSharingConsentByUserId: null,
  feedbackDataSharingTermsVersion: null,
  brandColor: "#6366f1",
  logoAssetId: null,
  logoUrl: null,
  createdAt: new Date("2026-04-01").toISOString(),
  updatedAt: new Date().toISOString(),
};

function agent(
  id: string,
  name: string,
  role: string,
  title: string,
  status: string,
  budget: number,
  spent: number,
  reportsTo: string | null = null,
) {
  return {
    id,
    companyId: COMPANY_ID,
    name,
    urlKey: id,
    role,
    title,
    icon: null,
    status,
    reportsTo,
    capabilities: null,
    adapterType: "claude_local",
    adapterConfig: {},
    runtimeConfig: {},
    budgetMonthlyCents: budget,
    spentMonthlyCents: spent,
    pauseReason: null,
    pausedAt: null,
    permissions: { canCreateAgents: role === "ceo" },
    lastHeartbeatAt: new Date().toISOString(),
    metadata: null,
    createdAt: new Date("2026-04-10").toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

export const MOCK_AGENTS = [
  agent("a-ceo", "Ellie Kim", "ceo", "대표이사 · AI 교육 총괄 · 전략", "active", 100000, 0),
  agent("a-cto", "박준서", "cto", "기술이사 · 플랫폼 아키텍트", "running", 90000, 0, "a-ceo"),
  agent("a-cmo", "이지현", "cmo", "마케팅이사 · 브랜드 & GTM", "active", 90000, 0, "a-ceo"),
  agent("a-pm", "장하늘", "pm", "프로덕트 총괄 · 멀티 SaaS 로드맵", "running", 80000, 0, "a-ceo"),
  agent("a-eng-fs", "김도윤", "engineer", "시니어 풀스택 엔지니어 · 웹앱 개발", "running", 80000, 0, "a-cto"),
  agent("a-eng-ai", "정민재", "engineer", "AI/ML 엔지니어 · LLM·프롬프트·에이전트", "active", 70000, 0, "a-cto"),
  agent("a-design", "윤서아", "designer", "UI/UX 디자이너 · 제품·브랜드 시스템", "active", 70000, 0, "a-cmo"),
  agent("a-research", "조유진", "researcher", "리서치 리드 · 교육학 연구·커리큘럼", "active", 60000, 0, "a-cmo"),
  agent("a-content", "한서연", "general", "콘텐츠 크리에이터 · 블로그·뉴스레터·SNS", "active", 50000, 0, "a-cmo"),
];

export const DASHBOARD = {
  companyId: COMPANY_ID,
  agents: { active: 6, running: 3, paused: 0, error: 0 },
  tasks: { open: 12, inProgress: 5, blocked: 1, done: 37 },
  costs: { monthSpendCents: 0, monthBudgetCents: 690000, monthUtilizationPercent: 0 },
  pendingApprovals: 0,
  budgets: { activeIncidents: 0, pendingApprovals: 0, pausedAgents: 0, pausedProjects: 0 },
};

function project(
  id: string,
  urlKey: string,
  name: string,
  description: string,
  leadAgentId: string | null,
  color: string,
) {
  return {
    id,
    companyId: COMPANY_ID,
    urlKey,
    goalId: null,
    goalIds: [],
    goals: [],
    name,
    description,
    status: "active",
    leadAgentId,
    targetDate: null,
    color,
    env: null,
    pauseReason: null,
    pausedAt: null,
    executionWorkspacePolicy: null,
    codebase: {
      workspaceId: null,
      repoUrl: null,
      repoRef: null,
      defaultRef: null,
      repoName: null,
      localFolder: null,
      managedFolder: "",
    },
    workspaces: [],
    primaryWorkspace: null,
    archivedAt: null,
    createdAt: new Date("2026-04-10").toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

export const MOCK_PROJECTS = [
  project("p-b2b-edu", "b2b-edu", "B2B AI 교육 프로그램",
    "기업/기관 대상 AI 활용 교육 커리큘럼 및 운영", "a-ceo", "#8b5cf6"),
  project("p-content", "content-sub", "온라인 콘텐츠 & 구독",
    "뉴스레터·강의·프리미엄 콘텐츠 구독 모델", "a-cmo", "#ec4899"),
  project("p-saas", "class-saas", "AI 수업보조 도우미 SaaS",
    "강사·교사를 위한 수업 자동화 웹앱 (판타지소설·Lasbook·골프앱 포함)", "a-pm", "#ef4444"),
  project("p-book", "ai-guide", "AI 교육 실전 가이드북",
    "AI 교육자를 위한 출판물·실습 자료", "a-research", "#f59e0b"),
  project("p-consult", "ai-consulting", "AI 도입 컨설팅",
    "기업·기관 AI 도입 자문 및 실행 지원", "a-ceo", "#3b82f6"),
];

export const HEALTH = {
  status: "ok",
  version: "demo-0.1.0",
  deploymentMode: "local_trusted",
  deploymentExposure: "private",
  authReady: true,
  bootstrapStatus: "ready",
  bootstrapInviteActive: false,
  features: { companyDeletionEnabled: true },
};
