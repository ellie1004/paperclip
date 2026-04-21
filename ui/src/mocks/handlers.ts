import { http, HttpResponse } from "msw";
import {
  COMPANY_ID,
  DASHBOARD,
  HEALTH,
  MOCK_AGENTS,
  MOCK_COMPANY,
  MOCK_PROJECTS,
} from "./data";

export const handlers = [
  // health / auth
  http.get("/api/health", () => HttpResponse.json(HEALTH)),
  http.get("/api/auth/get-session", () => HttpResponse.json(null)),
  http.get("/api/auth/session", () => HttpResponse.json(null)),

  // companies
  http.get("/api/companies", () => HttpResponse.json([MOCK_COMPANY])),
  http.get("/api/companies/stats", () => HttpResponse.json({ total: 1 })),
  http.get(`/api/companies/${COMPANY_ID}`, () => HttpResponse.json(MOCK_COMPANY)),

  // agents — powers the team roster
  http.get(`/api/companies/${COMPANY_ID}/agents`, () => HttpResponse.json(MOCK_AGENTS)),
  http.get(`/api/companies/${COMPANY_ID}/org`, () => HttpResponse.json([])),
  http.get(`/api/companies/${COMPANY_ID}/agent-configurations`, () => HttpResponse.json([])),

  // dashboard + projects
  http.get(`/api/companies/${COMPANY_ID}/dashboard`, () => HttpResponse.json(DASHBOARD)),
  http.get(`/api/companies/${COMPANY_ID}/projects`, () => HttpResponse.json(MOCK_PROJECTS)),

  // catch-all for other company-scoped GETs → empty array prevents crashes
  http.get(`/api/companies/${COMPANY_ID}/*`, () => HttpResponse.json([])),

  // instance / adapters / plugins
  http.get("/api/instance/*", () => HttpResponse.json({})),
  http.get("/api/adapters", () => HttpResponse.json([])),
  http.get("/api/plugins*", () => HttpResponse.json([])),

  // fallback for any other GET — keep the app alive
  http.get("/api/*", () => HttpResponse.json([])),

  // mutations → pretend success
  http.post("/api/*", () => HttpResponse.json({ ok: true })),
  http.patch("/api/*", () => HttpResponse.json({ ok: true })),
  http.put("/api/*", () => HttpResponse.json({ ok: true })),
  http.delete("/api/*", () => HttpResponse.json({ ok: true })),
];
