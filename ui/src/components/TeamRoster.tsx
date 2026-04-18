import { useMemo } from "react";
import { Link } from "@/lib/router";
import { useQuery } from "@tanstack/react-query";
import type { Agent, AgentRole } from "@paperclipai/shared";
import { agentsApi } from "../api/agents";
import { queryKeys } from "../lib/queryKeys";
import { cn } from "../lib/utils";

type RoleStyle = {
  emoji: string;
  label: string;
  gradient: string;
  ring: string;
  plaque: string;
  accent: string;
};

const ROLE_STYLES: Record<AgentRole, RoleStyle> = {
  ceo: {
    emoji: "👑",
    label: "대표이사",
    gradient: "from-amber-200 via-yellow-100 to-orange-200 dark:from-amber-500/30 dark:via-yellow-500/20 dark:to-orange-500/30",
    ring: "ring-amber-300/70 dark:ring-amber-400/40",
    plaque: "bg-amber-50 border-amber-200 dark:bg-amber-500/10 dark:border-amber-500/30",
    accent: "text-amber-700 dark:text-amber-300",
  },
  cto: {
    emoji: "🛠️",
    label: "기술총괄",
    gradient: "from-sky-200 via-blue-100 to-indigo-200 dark:from-sky-500/30 dark:via-blue-500/20 dark:to-indigo-500/30",
    ring: "ring-sky-300/70 dark:ring-sky-400/40",
    plaque: "bg-sky-50 border-sky-200 dark:bg-sky-500/10 dark:border-sky-500/30",
    accent: "text-sky-700 dark:text-sky-300",
  },
  cmo: {
    emoji: "📣",
    label: "마케팅총괄",
    gradient: "from-pink-200 via-rose-100 to-fuchsia-200 dark:from-pink-500/30 dark:via-rose-500/20 dark:to-fuchsia-500/30",
    ring: "ring-pink-300/70 dark:ring-pink-400/40",
    plaque: "bg-pink-50 border-pink-200 dark:bg-pink-500/10 dark:border-pink-500/30",
    accent: "text-pink-700 dark:text-pink-300",
  },
  cfo: {
    emoji: "💰",
    label: "재무총괄",
    gradient: "from-emerald-200 via-green-100 to-teal-200 dark:from-emerald-500/30 dark:via-green-500/20 dark:to-teal-500/30",
    ring: "ring-emerald-300/70 dark:ring-emerald-400/40",
    plaque: "bg-emerald-50 border-emerald-200 dark:bg-emerald-500/10 dark:border-emerald-500/30",
    accent: "text-emerald-700 dark:text-emerald-300",
  },
  engineer: {
    emoji: "💻",
    label: "엔지니어",
    gradient: "from-indigo-200 via-violet-100 to-purple-200 dark:from-indigo-500/30 dark:via-violet-500/20 dark:to-purple-500/30",
    ring: "ring-indigo-300/70 dark:ring-indigo-400/40",
    plaque: "bg-indigo-50 border-indigo-200 dark:bg-indigo-500/10 dark:border-indigo-500/30",
    accent: "text-indigo-700 dark:text-indigo-300",
  },
  designer: {
    emoji: "🎨",
    label: "디자이너",
    gradient: "from-fuchsia-200 via-pink-100 to-rose-200 dark:from-fuchsia-500/30 dark:via-pink-500/20 dark:to-rose-500/30",
    ring: "ring-fuchsia-300/70 dark:ring-fuchsia-400/40",
    plaque: "bg-fuchsia-50 border-fuchsia-200 dark:bg-fuchsia-500/10 dark:border-fuchsia-500/30",
    accent: "text-fuchsia-700 dark:text-fuchsia-300",
  },
  pm: {
    emoji: "📋",
    label: "프로젝트매니저",
    gradient: "from-teal-200 via-cyan-100 to-sky-200 dark:from-teal-500/30 dark:via-cyan-500/20 dark:to-sky-500/30",
    ring: "ring-teal-300/70 dark:ring-teal-400/40",
    plaque: "bg-teal-50 border-teal-200 dark:bg-teal-500/10 dark:border-teal-500/30",
    accent: "text-teal-700 dark:text-teal-300",
  },
  qa: {
    emoji: "🔍",
    label: "품질보증",
    gradient: "from-lime-200 via-green-100 to-emerald-200 dark:from-lime-500/30 dark:via-green-500/20 dark:to-emerald-500/30",
    ring: "ring-lime-300/70 dark:ring-lime-400/40",
    plaque: "bg-lime-50 border-lime-200 dark:bg-lime-500/10 dark:border-lime-500/30",
    accent: "text-lime-700 dark:text-lime-300",
  },
  devops: {
    emoji: "⚙️",
    label: "DevOps",
    gradient: "from-slate-200 via-gray-100 to-zinc-200 dark:from-slate-500/30 dark:via-gray-500/20 dark:to-zinc-500/30",
    ring: "ring-slate-300/70 dark:ring-slate-400/40",
    plaque: "bg-slate-50 border-slate-200 dark:bg-slate-500/10 dark:border-slate-500/30",
    accent: "text-slate-700 dark:text-slate-300",
  },
  researcher: {
    emoji: "🔬",
    label: "리서처",
    gradient: "from-violet-200 via-purple-100 to-indigo-200 dark:from-violet-500/30 dark:via-purple-500/20 dark:to-indigo-500/30",
    ring: "ring-violet-300/70 dark:ring-violet-400/40",
    plaque: "bg-violet-50 border-violet-200 dark:bg-violet-500/10 dark:border-violet-500/30",
    accent: "text-violet-700 dark:text-violet-300",
  },
  general: {
    emoji: "🤖",
    label: "제너럴",
    gradient: "from-gray-200 via-slate-100 to-zinc-200 dark:from-gray-500/30 dark:via-slate-500/20 dark:to-zinc-500/30",
    ring: "ring-gray-300/70 dark:ring-gray-400/40",
    plaque: "bg-gray-50 border-gray-200 dark:bg-gray-500/10 dark:border-gray-500/30",
    accent: "text-gray-700 dark:text-gray-300",
  },
};

const STATUS_DOT: Record<string, { color: string; label: string }> = {
  active: { color: "bg-emerald-500", label: "근무중" },
  running: { color: "bg-cyan-500 animate-pulse", label: "업무수행" },
  idle: { color: "bg-slate-400", label: "대기" },
  paused: { color: "bg-amber-500", label: "일시중지" },
  pending_approval: { color: "bg-violet-500", label: "승인대기" },
  error: { color: "bg-red-500", label: "오류" },
  terminated: { color: "bg-zinc-500", label: "퇴사" },
};

const ROLE_ORDER: AgentRole[] = [
  "ceo",
  "cto",
  "cmo",
  "cfo",
  "pm",
  "engineer",
  "designer",
  "researcher",
  "qa",
  "devops",
  "general",
];

function roleStyle(role: string | null | undefined): RoleStyle {
  if (role && role in ROLE_STYLES) return ROLE_STYLES[role as AgentRole];
  return ROLE_STYLES.general;
}

function formatCents(cents: number): string {
  if (!cents) return "$0";
  return `$${(cents / 100).toLocaleString()}`;
}

interface TeamRosterProps {
  companyId: string;
}

export function TeamRoster({ companyId }: TeamRosterProps) {
  const { data: agents } = useQuery({
    queryKey: queryKeys.agents.list(companyId),
    queryFn: () => agentsApi.list(companyId),
  });

  const orderedAgents = useMemo(() => {
    if (!agents) return [];
    const rank = (role: string | null | undefined) => {
      const i = ROLE_ORDER.indexOf((role ?? "general") as AgentRole);
      return i === -1 ? ROLE_ORDER.length : i;
    };
    return [...agents].sort((a, b) => {
      const r = rank(a.role) - rank(b.role);
      if (r !== 0) return r;
      return a.name.localeCompare(b.name);
    });
  }, [agents]);

  if (!agents || agents.length === 0) return null;

  return (
    <div>
      <div className="mb-3 flex items-baseline justify-between">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
          팀 로스터 <span className="normal-case font-normal">· Team Roster</span>
        </h3>
        <span className="text-xs text-muted-foreground">{orderedAgents.length}명</span>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
        {orderedAgents.map((agent) => (
          <EmployeeCard key={agent.id} agent={agent} />
        ))}
      </div>
    </div>
  );
}

function EmployeeCard({ agent }: { agent: Agent }) {
  const style = roleStyle(agent.role);
  const status = STATUS_DOT[agent.status] ?? STATUS_DOT.active;
  const title = agent.title ?? style.label;
  const budget = agent.budgetMonthlyCents ?? 0;
  const spent = agent.spentMonthlyCents ?? 0;
  const usage = budget > 0 ? Math.min(100, Math.round((spent / budget) * 100)) : 0;

  return (
    <Link
      to={`/agents/${agent.id}`}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-2xl border bg-card shadow-sm transition-all no-underline text-inherit",
        "hover:-translate-y-0.5 hover:shadow-lg",
        style.plaque,
      )}
    >
      {/* gradient top band with avatar */}
      <div className={cn(
        "relative flex items-center justify-center py-5 bg-gradient-to-br",
        style.gradient,
      )}>
        <div className={cn(
          "flex size-16 items-center justify-center rounded-full bg-white/95 text-3xl shadow-md ring-2 dark:bg-background/90",
          style.ring,
        )}>
          <span aria-hidden>{style.emoji}</span>
        </div>

        {/* status dot top-right */}
        <span className="absolute top-2 right-2 inline-flex items-center gap-1 rounded-full bg-background/80 px-1.5 py-0.5 text-[10px] font-medium backdrop-blur">
          <span className={cn("size-1.5 rounded-full", status.color)} />
          <span className="text-muted-foreground">{status.label}</span>
        </span>

        {/* role plaque pill bottom-center */}
        <span className={cn(
          "absolute -bottom-2 left-1/2 -translate-x-1/2 rounded-full border bg-background px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide shadow-sm",
          style.accent,
          style.plaque,
        )}>
          {(agent.role ?? "general").toUpperCase()}
        </span>
      </div>

      {/* name plate */}
      <div className="flex flex-1 flex-col items-center gap-0.5 px-3 pt-4 pb-3 text-center">
        <div className="text-sm font-semibold leading-tight line-clamp-1" title={agent.name}>
          {agent.name}
        </div>
        <div className="text-[11px] text-muted-foreground line-clamp-1" title={title}>
          {title}
        </div>

        {budget > 0 && (
          <div className="mt-2 w-full">
            <div className="h-1 w-full overflow-hidden rounded-full bg-muted">
              <div
                className={cn("h-full rounded-full transition-all", status.color)}
                style={{ width: `${usage}%` }}
              />
            </div>
            <div className="mt-1 flex items-center justify-between text-[10px] text-muted-foreground">
              <span>{formatCents(spent)}</span>
              <span>/ {formatCents(budget)}</span>
            </div>
          </div>
        )}
      </div>
    </Link>
  );
}
