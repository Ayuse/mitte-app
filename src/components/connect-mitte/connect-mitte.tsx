"use client";

import Link from "next/link";

import { AnimatePresence, motion } from "framer-motion";
import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";

import { cn } from "@/utils/helpers";

import {
  dashboardDarkVars,
  dashboardLightVars,
  DashboardSidebarNav,
  useEffectiveTheme,
  usePersistentThemeMode,
} from "@/components/dashboard-sidebar";

import {
  type AgentMeta,
  type ConnectAgent,
  type ConnectMethod,
  type IconComponent,
  type IconProps,
  type MethodMeta,
  type ModelMeta,
  type MockJob,
} from "./types";

const spring = { type: "spring" as const, bounce: 0.1, duration: 0.3 };

const cmDarkVars: React.CSSProperties = {
  "--cm-bg": "#05060a",
  "--cm-panel": "#0c0e14",
  "--cm-fg": "#ffffff",
  "--cm-fg-muted": "rgba(255,255,255,0.62)",
  "--cm-fg-faint": "rgba(255,255,255,0.38)",
  "--cm-surface": "rgba(255,255,255,0.04)",
  "--cm-surface-strong": "rgba(255,255,255,0.08)",
  "--cm-border": "rgba(255,255,255,0.08)",
  "--cm-tip": "#c8ff5a",
  "--cm-tip-bg": "rgba(200, 255, 90, 0.06)",
  "--cm-tip-border": "rgba(200, 255, 90, 0.18)",
  "--cm-accent": "#8b9cff",
  "--cm-code-bg": "rgba(0,0,0,0.55)",
  "--cm-pill-bg": "#ffffff",
  "--cm-pill-fg": "#0c0e14",
  "--cm-dot": "rgba(255,255,255,0.06)",
  "--cm-glow": "rgba(139, 156, 255, 0.10)",
} as React.CSSProperties;

const cmLightVars: React.CSSProperties = {
  "--cm-bg": "#fafafa",
  "--cm-panel": "#ffffff",
  "--cm-fg": "#0f172a",
  "--cm-fg-muted": "rgba(15,23,42,0.62)",
  "--cm-fg-faint": "rgba(15,23,42,0.38)",
  "--cm-surface": "rgba(15,23,42,0.04)",
  "--cm-surface-strong": "rgba(15,23,42,0.08)",
  "--cm-border": "rgba(15,23,42,0.10)",
  "--cm-tip": "#3f6b00",
  "--cm-tip-bg": "rgba(180, 230, 70, 0.12)",
  "--cm-tip-border": "rgba(120, 180, 30, 0.30)",
  "--cm-accent": "#4f5fd1",
  "--cm-code-bg": "#f1f5f9",
  "--cm-pill-bg": "#334155",
  "--cm-pill-fg": "#ffffff",
  "--cm-dot": "rgba(15,23,42,0.10)",
  "--cm-glow": "rgba(79, 95, 209, 0.10)",
} as React.CSSProperties;

const NAV_FONT =
  'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';

const stroke = (paths: React.ReactNode): IconComponent =>
  function StrokeIcon({ className, style }: IconProps) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
        className={className}
        style={style}
      >
        {paths}
      </svg>
    );
  };

const ServerIcon = stroke(
  <>
    <rect width={20} height={8} x={2} y={2} rx={2} />
    <rect width={20} height={8} x={2} y={14} rx={2} />
    <path d="M6 6h.01" />
    <path d="M6 18h.01" />
  </>
);

const TerminalIcon = stroke(
  <>
    <polyline points="4 17 10 11 4 5" />
    <line x1={12} x2={20} y1={19} y2={19} />
  </>
);

const FileIcon = stroke(
  <>
    <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
    <polyline points="14 2 14 8 20 8" />
  </>
);

const CopyIcon = stroke(
  <>
    <rect width={14} height={14} x={8} y={8} rx={2} />
    <path d="M4 16V4a2 2 0 0 1 2-2h12" />
  </>
);

const CheckIcon = stroke(<polyline points="20 6 9 17 4 12" />);

const ExternalIcon = stroke(
  <>
    <path d="M15 3h6v6" />
    <path d="M10 14 21 3" />
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
  </>
);

const ArrowRightIcon = stroke(
  <>
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </>
);

const SparkleIcon = stroke(
  <path d="M12 3v3M12 18v3M5 12H2M22 12h-3M6.34 6.34 4.22 4.22M19.78 19.78l-2.12-2.12M6.34 17.66l-2.12 2.12M19.78 4.22l-2.12 2.12M12 8a4 4 0 1 0 4 4" />
);

const PlayIcon = stroke(<polygon points="6 3 20 12 6 21 6 3" />);

const StopIcon = stroke(<rect width={12} height={12} x={6} y={6} rx={1} />);

const InfoBangIcon = stroke(
  <>
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </>
);

const ClaudeMark = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden className={className}>
    <circle cx={12} cy={12} r={12} fill="#cc785c" />
    <g transform="translate(5 5) scale(0.583)" fill="#fff">
      <path d="m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z" />
    </g>
  </svg>
);

const CursorMark = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden className={className}>
    <circle cx={12} cy={12} r={12} fill="#0a0a0a" />
    <g transform="translate(5 5) scale(0.583)" fill="#fff">
      <path d="M11.503.131 1.891 5.678a.84.84 0 0 0-.42.726v11.188c0 .3.162.575.42.724l9.609 5.55a1 1 0 0 0 .998 0l9.61-5.55a.84.84 0 0 0 .42-.724V6.404a.84.84 0 0 0-.42-.726L12.497.131a1.01 1.01 0 0 0-.996 0M2.657 6.338h18.55c.263 0 .43.287.297.515L12.23 22.918c-.062.107-.229.064-.229-.06V12.335a.59.59 0 0 0-.295-.51l-9.11-5.257c-.109-.063-.064-.23.061-.23" />
    </g>
  </svg>
);

const WindsurfMark = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden className={className}>
    <circle cx={12} cy={12} r={12} fill="#1ec5b3" />
    <g transform="translate(5 5) scale(0.583)" fill="#fff">
      <path d="M23.55 5.067c-1.2038-.002-2.1806.973-2.1806 2.1765v4.8676c0 .972-.8035 1.7594-1.7597 1.7594-.568 0-1.1352-.286-1.4718-.7659l-4.9713-7.1003c-.4125-.5896-1.0837-.941-1.8103-.941-1.1334 0-2.1533.9635-2.1533 2.153v4.8957c0 .972-.7969 1.7594-1.7596 1.7594-.57 0-1.1363-.286-1.4728-.7658L.4076 5.1598C.2822 4.9798 0 5.0688 0 5.2882v4.2452c0 .2147.0656.4228.1884.599l5.4748 7.8183c.3234.462.8006.8052 1.3509.9298 1.3771.313 2.6446-.747 2.6446-2.0977v-4.893c0-.972.7875-1.7593 1.7596-1.7593h.003a1.798 1.798 0 0 1 1.4718.7658l4.9723 7.0994c.4135.5905 1.05.941 1.8093.941 1.1587 0 2.1515-.9645 2.1515-2.153v-4.8948c0-.972.7875-1.7594 1.7596-1.7594h.194a.22.22 0 0 0 .2204-.2202v-4.622a.22.22 0 0 0-.2203-.2203Z" />
    </g>
  </svg>
);

const ReplitMark = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden className={className}>
    <circle cx={12} cy={12} r={12} fill="#f26207" />
    <g transform="translate(5 5) scale(0.583)" fill="#fff">
      <path d="M2 1.5A1.5 1.5 0 0 1 3.5 0h7A1.5 1.5 0 0 1 12 1.5V8H3.5A1.5 1.5 0 0 1 2 6.5ZM12 8h8.5A1.5 1.5 0 0 1 22 9.5v5a1.5 1.5 0 0 1-1.5 1.5H12ZM2 17.5A1.5 1.5 0 0 1 3.5 16H12v6.5a1.5 1.5 0 0 1-1.5 1.5h-7A1.5 1.5 0 0 1 2 22.5Z" />
    </g>
  </svg>
);

const GithubIcon = ({ className }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden
    className={className}
  >
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2" />
  </svg>
);

const agents: AgentMeta[] = [
  { id: "claude", name: "Claude", icon: ClaudeMark, accent: "#cc785c" },
  { id: "cursor", name: "Cursor", icon: CursorMark, accent: "#5b6470" },
  { id: "windsurf", name: "Windsurf", icon: WindsurfMark, accent: "#1ec5b3" },
  { id: "replit", name: "Replit", icon: ReplitMark, accent: "#f26207" },
];

const methods: MethodMeta[] = [
  {
    id: "mcp",
    label: "MCP",
    icon: ServerIcon,
    subtitle: "for chat",
    bestFor: "Best for chat — Claude and other MCP-aware agents.",
  },
  {
    id: "cli",
    label: "CLI",
    icon: TerminalIcon,
    subtitle: "for terminal",
    bestFor: "Best for scripts, automation, CI/CD.",
  },
  {
    id: "skill",
    label: "Skill",
    icon: FileIcon,
    subtitle: "for IDE agents",
    bestFor: "Best for Claude Code, Cursor, Codex.",
  },
];

const models: ModelMeta[] = [
  {
    id: "nano_banana_2",
    name: "Nano Banana 2",
    kind: "image",
    resultSrc:
      "https://cdn.mitte.ai/mitte-prod/u/yghBv272/image/d65bf088-97db-4f3a-bb8d-fc338a1f1210.jpg?width=500&quality=90",
    resultKind: "image",
    estimateSeconds: 4,
  },
  {
    id: "gpt_image_2",
    name: "GPT Image 2",
    kind: "image",
    resultSrc:
      "https://cdn.mitte.ai/mitte-prod/u/yghBv272/image/ae9b8d99-e639-4233-8497-368e0ed34e49.jpg?width=500&quality=90",
    resultKind: "image",
    estimateSeconds: 4,
  },
  {
    id: "seedance_2_0",
    name: "Seedance 2.0",
    kind: "video",
    resultSrc:
      "https://cdn.mitte.ai/mitte-prod/u/yghBv272/attachments/e6ee33bf-c033-47f6-a9f7-5034005cad02__61605aac-bf09-48a7-ac13-e7090fa6717f.mp4?width=500",
    resultKind: "video",
    estimateSeconds: 7,
  },
  {
    id: "veo3_1",
    name: "Veo 3.1",
    kind: "video",
    resultSrc:
      "https://cdn.mitte.ai/mitte-prod/u/yghBv272/attachments/uploads/1a933cbf-c986-4c80-8d08-ee092ed16fdf.mp4?width=500",
    resultKind: "video",
    estimateSeconds: 8,
  },
];

type Step = {
  title: string;
  body: React.ReactNode;
  code?: { value: string; copyable: true };
  link?: { label: string; href?: string };
};

const mcpStepsFor = (agent: ConnectAgent): Step[] => {
  const agentMeta = agents.find((a) => a.id === agent)!;
  return [
    {
      title: "Install the MCP server",
      body: (
        <>
          One line. The server speaks stdio MCP, ready for{" "}
          <span className="font-medium text-[var(--cm-fg)]">
            {agentMeta.name}
          </span>{" "}
          or any other MCP client.
        </>
      ),
      code: {
        value: "npm install -g https://www.ayoshina.dev/mitte-mcp.tgz",
        copyable: true,
      },
    },
    {
      title: "Register with your agent",
      body: (
        <>
          Add this snippet to{" "}
          <span className="font-medium text-[var(--cm-fg)]">
            {agentMeta.name}
          </span>
          's MCP config:
        </>
      ),
      code: {
        value: '{"mcpServers":{"mitte":{"command":"mitte-mcp"}}}',
        copyable: true,
      },
    },
    {
      title: "Restart and prompt",
      body: (
        <>
          Reload {agentMeta.name} and ask it to{" "}
          <span className="font-medium text-[var(--cm-fg)]">
            generate an image with Mitte
          </span>
          . It'll call the tools directly.
        </>
      ),
    },
  ];
};

const cliSteps: Step[] = [
  {
    title: "Install the CLI",
    body: <>One line — auth, polling, and result fetching all handled.</>,
    code: {
      value: "npm install -g https://www.ayoshina.dev/mitte-cli.tgz",
      copyable: true,
    },
  },
  {
    title: "Sign in",
    body: (
      <>
        Opens a browser, takes 5 seconds. Run{" "}
        <span className="font-medium text-[var(--cm-fg)]">
          mitte auth login
        </span>{" "}
        and you're authenticated.
      </>
    ),
    code: { value: "mitte auth login", copyable: true },
  },
  {
    title: "Generate",
    body: (
      <>
        From scripts, CI, or pipes. Output is JSON-able with{" "}
        <span className="font-medium text-[var(--cm-fg)]">--json</span>.
      </>
    ),
    code: {
      value: 'mitte generate create nano_banana_2 -p "..." --wait',
      copyable: true,
    },
  },
];

const skillSteps: Step[] = [
  {
    title: "Install the skills",
    body: (
      <>
        Pulls all three skills — generate, soul-id, and storyboard — into your
        agent.
      </>
    ),
    code: {
      value: "npm install -g https://www.ayoshina.dev/mitte-skills.tgz",
      copyable: true,
    },
  },
  {
    title: "Sign in",
    body: (
      <>
        Connects your account so the skills can submit jobs through the{" "}
        <span className="font-medium text-[var(--cm-fg)]">mitte</span> CLI.
      </>
    ),
    code: { value: "mitte auth login", copyable: true },
  },
  {
    title: "Invoke from chat",
    body: (
      <>
        Works with Claude Code, Cursor, Codex, and any other agent that loads
        markdown skills.
      </>
    ),
    code: { value: "/mitte:generate", copyable: true },
  },
];

const stepsFor = (method: ConnectMethod, agent: ConnectAgent): Step[] => {
  if (method === "mcp") return mcpStepsFor(agent);
  if (method === "cli") return cliSteps;
  return skillSteps;
};

const useCopy = () => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const copy = useCallback(async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // best effort
    }
    setCopiedKey(key);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setCopiedKey(null), 1500);
  }, []);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  return { copiedKey, copy };
};

type CopyChipProps = {
  value: string;
  copyKey: string;
  copiedKey: string | null;
  onCopy: (key: string, value: string) => void;
  truncate?: boolean;
};

const CopyChip = ({
  value,
  copyKey,
  copiedKey,
  onCopy,
  truncate,
}: CopyChipProps) => {
  const isCopied = copiedKey === copyKey;
  return (
    <button
      type="button"
      onClick={() => onCopy(copyKey, value)}
      className="group/copy flex w-full cursor-pointer items-center gap-2 rounded-md border px-3 py-2.5 text-left font-mono text-[12.5px] leading-none transition-colors hover:bg-[var(--cm-surface-strong)]"
      style={{
        background: "var(--cm-code-bg)",
        borderColor: "var(--cm-border)",
        color: "var(--cm-fg)",
      }}
    >
      <TerminalIcon className="size-3.5 shrink-0 text-[var(--cm-fg-faint)]" />
      <span className={cn("flex-1", truncate && "truncate")}>{value}</span>
      <span className="relative flex size-4 shrink-0 items-center justify-center text-[var(--cm-fg-faint)]">
        <AnimatePresence initial={false} mode="wait">
          {isCopied ? (
            <motion.span
              key="check"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={{ duration: 0.15 }}
              className="absolute inset-0 flex items-center justify-center text-[var(--cm-tip)]"
            >
              <CheckIcon className="size-4" />
            </motion.span>
          ) : (
            <motion.span
              key="copy"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="absolute inset-0 flex items-center justify-center transition-colors group-hover/copy:text-[var(--cm-fg)]"
            >
              <CopyIcon className="size-4" />
            </motion.span>
          )}
        </AnimatePresence>
      </span>
    </button>
  );
};

type StepCardProps = {
  index: number;
  step: Step;
  copiedKey: string | null;
  onCopy: (key: string, value: string) => void;
  cardKey: string;
};

const StepCard = ({
  index,
  step,
  copiedKey,
  onCopy,
  cardKey,
}: StepCardProps) => (
  <div className="flex flex-col gap-3">
    <div className="flex items-center gap-2.5">
      <span
        className="flex size-6 shrink-0 items-center justify-center rounded-full text-[12px] font-medium"
        style={{
          background: "var(--cm-surface-strong)",
          color: "var(--cm-fg-muted)",
        }}
      >
        {index + 1}
      </span>
      <h3 className="text-[15px] font-medium text-[var(--cm-fg)]">
        {step.title}
      </h3>
    </div>
    <p className="text-[13px] leading-5 text-[var(--cm-fg-muted)]">
      {step.body}
    </p>
    {step.link && (
      <span
        className="inline-flex w-fit items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[12.5px]"
        style={{
          background: "var(--cm-code-bg)",
          border: "1px solid var(--cm-border)",
          color: "var(--cm-fg)",
        }}
      >
        {step.link.label}
        <ExternalIcon className="size-3.5 text-[var(--cm-fg-faint)]" />
      </span>
    )}
    {step.code && (
      <CopyChip
        value={step.code.value}
        copyKey={`${cardKey}:${index}`}
        copiedKey={copiedKey}
        onCopy={onCopy}
        truncate
      />
    )}
  </div>
);

type AgentSwitcherProps = {
  value: ConnectAgent;
  onChange: (next: ConnectAgent) => void;
  layoutId: string;
};

const AgentSwitcher = ({ value, onChange, layoutId }: AgentSwitcherProps) => {
  return (
    <div
      className="relative flex shrink-0 items-center gap-0.5 rounded-full p-1"
      style={{
        background: "var(--cm-surface)",
        border: "1px solid var(--cm-border)",
      }}
    >
      {agents.map(({ id, name, icon: Icon }) => {
        const isActive = value === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => onChange(id)}
            aria-pressed={isActive}
            className="relative flex h-9 cursor-pointer items-center gap-1.5 rounded-full px-3 text-[13.5px] transition-colors"
            style={{
              color: isActive ? "var(--cm-pill-fg)" : "var(--cm-fg-muted)",
            }}
          >
            {isActive && (
              <motion.span
                layoutId={layoutId}
                transition={spring}
                className="absolute inset-0 rounded-full"
                style={{ background: "var(--cm-pill-bg)" }}
                aria-hidden
              />
            )}
            <Icon className="relative z-10 size-[18px]" />
            <span className="relative z-10 font-medium">{name}</span>
          </button>
        );
      })}
    </div>
  );
};

const HeroLogo = ({ agent }: { agent: AgentMeta }) => (
  <span
    aria-hidden
    className="relative inline-flex size-12 items-center justify-center align-middle md:size-14"
  >
    <span
      aria-hidden
      className="absolute inset-0 rounded-full blur-2xl"
      style={{ background: agent.accent, opacity: 0.35 }}
    />
    <span className="relative flex size-10 items-center justify-center md:size-12">
      <agent.icon className="size-10 md:size-12" />
    </span>
  </span>
);

type HeroProps = { agent: AgentMeta };

const Hero = ({ agent }: HeroProps) => (
  <div className="flex flex-col items-center text-center">
    <h1
      className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[28px] leading-[1.05] font-medium tracking-tight md:text-[44px]"
      style={{ color: "var(--cm-fg)" }}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={agent.id}
          initial={{ opacity: 0, y: 6, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -6, filter: "blur(4px)" }}
          transition={spring}
          className="flex items-center gap-3"
        >
          <HeroLogo agent={agent} />
          <span className="font-medium tracking-tight uppercase">
            {agent.name}
          </span>
        </motion.span>
      </AnimatePresence>
      <span>INTO A CINEMATIC STUDIO</span>
    </h1>
    <p className="mt-4 max-w-[640px] text-[14px] leading-6 text-[var(--cm-fg-muted)] md:text-[15px]">
      Connect Mitte to Claude, Cursor, Windsurf and Replit and generate
      cinematic images and videos right from your conversations.
    </p>
  </div>
);

type MethodCardProps = {
  method: MethodMeta;
  agent: ConnectAgent;
  copiedKey: string | null;
  onCopy: (key: string, value: string) => void;
  index: number;
};

const MethodCard = ({
  method,
  agent,
  copiedKey,
  onCopy,
  index,
}: MethodCardProps) => {
  const cardKey = `${method.id}:${agent}`;
  const steps = useMemo(() => stepsFor(method.id, agent), [method.id, agent]);
  const Icon = method.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ ...spring, delay: 0.05 + index * 0.06 }}
      className="relative flex flex-col overflow-hidden rounded-2xl"
      style={{
        background: "var(--cm-panel)",
        border: "1px solid var(--cm-border)",
      }}
    >
      <div
        className="flex items-center justify-between gap-2 px-5 py-4"
        style={{ borderBottom: "1px solid var(--cm-border)" }}
      >
        <div className="flex items-center gap-2.5">
          <span
            className="flex size-8 shrink-0 items-center justify-center rounded-md"
            style={{
              background: "var(--cm-surface-strong)",
              color: "var(--cm-fg)",
            }}
          >
            <Icon className="size-4" />
          </span>
          <div className="flex flex-col">
            <span className="text-[15px] font-medium text-[var(--cm-fg)]">
              {method.label}
            </span>
            <span className="text-[11.5px] text-[var(--cm-fg-faint)]">
              {method.subtitle}
            </span>
          </div>
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={cardKey}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.18 }}
          className="flex flex-1 flex-col gap-6 p-5"
        >
          {steps.map((step, i) => (
            <StepCard
              key={`${cardKey}-${i}`}
              index={i}
              step={step}
              cardKey={cardKey}
              copiedKey={copiedKey}
              onCopy={onCopy}
            />
          ))}
        </motion.div>
      </AnimatePresence>

      <div
        className="flex items-center gap-2 px-5 py-3 text-[11.5px]"
        style={{
          borderTop: "1px solid var(--cm-border)",
          color: "var(--cm-fg-muted)",
        }}
      >
        <InfoBangIcon className="size-3" style={{ color: "var(--cm-tip)" }} />
        <span>{method.bestFor}</span>
      </div>
    </motion.div>
  );
};

const useMockJob = () => {
  const [job, setJob] = useState<MockJob | null>(null);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  const start = useCallback(
    (model: ModelMeta, prompt: string) => {
      clearTimers();
      const id = `job_${Math.random().toString(36).slice(2, 10)}`;
      const startedAt = Date.now();
      const initial: MockJob = {
        id,
        status: "queued",
        modelId: model.id,
        prompt,
        progress: 0,
        logs: [
          { ts: 0, line: `POST /v1/jobs { model: "${model.id}" }` },
          { ts: 60, line: `← 202 Accepted  job_id=${id}` },
        ],
        startedAt,
      };
      setJob(initial);

      const total = Math.max(2500, model.estimateSeconds * 1000);
      const tick = 200;
      const queueDelay = 600;

      timersRef.current.push(
        setTimeout(() => {
          setJob((prev) =>
            prev && prev.id === id
              ? {
                  ...prev,
                  status: "running",
                  logs: [
                    ...prev.logs,
                    { ts: Date.now() - startedAt, line: `status: running` },
                  ],
                }
              : prev
          );
        }, queueDelay)
      );

      const steps = Math.floor(total / tick);
      for (let i = 1; i <= steps; i++) {
        timersRef.current.push(
          setTimeout(
            () => {
              setJob((prev) => {
                if (!prev || prev.id !== id) return prev;
                const progress = Math.min(0.99, i / steps);
                const nextLogs = [...prev.logs];
                if (i % Math.max(3, Math.floor(steps / 4)) === 0) {
                  nextLogs.push({
                    ts: Date.now() - startedAt,
                    line: `GET /v1/jobs/${id}  → ${Math.round(progress * 100)}%`,
                  });
                }
                return { ...prev, progress, logs: nextLogs };
              });
            },
            queueDelay + i * tick
          )
        );
      }

      timersRef.current.push(
        setTimeout(
          () => {
            setJob((prev) =>
              prev && prev.id === id
                ? {
                    ...prev,
                    status: "completed",
                    progress: 1,
                    resultSrc: model.resultSrc,
                    resultKind: model.resultKind,
                    logs: [
                      ...prev.logs,
                      {
                        ts: Date.now() - startedAt,
                        line: `← 200 OK  result_url=cdn.mitte.ai/...`,
                      },
                      {
                        ts: Date.now() - startedAt,
                        line: `status: completed`,
                      },
                    ],
                  }
                : prev
            );
          },
          queueDelay + total + 200
        )
      );
    },
    [clearTimers]
  );

  const cancel = useCallback(() => {
    clearTimers();
    setJob((prev) =>
      prev
        ? {
            ...prev,
            status: "failed",
            logs: [
              ...prev.logs,
              { ts: Date.now() - prev.startedAt, line: `status: cancelled` },
            ],
          }
        : prev
    );
  }, [clearTimers]);

  const reset = useCallback(() => {
    clearTimers();
    setJob(null);
  }, [clearTimers]);

  return { job, start, cancel, reset };
};

type PlaygroundProps = {
  agent: AgentMeta;
};

const formatMs = (ms: number) => {
  const s = Math.floor(ms / 1000);
  const dec = Math.floor((ms % 1000) / 100);
  return `${s}.${dec}s`;
};

const Playground = ({ agent }: PlaygroundProps) => {
  const [prompt, setPrompt] = useState(
    "cinematic portrait, golden hour, 50mm, shallow depth of field"
  );
  const [modelId, setModelId] = useState(models[0].id);
  const [method, setMethod] = useState<ConnectMethod>("mcp");
  const model = models.find((m) => m.id === modelId) ?? models[0];
  const { job, start, cancel, reset } = useMockJob();

  const busy = job?.status === "queued" || job?.status === "running";

  const onSubmit = () => {
    if (busy) {
      cancel();
      return;
    }
    if (!prompt.trim()) return;
    start(model, prompt.trim());
  };

  const commandPreview = useMemo(() => {
    if (method === "cli") {
      return `mitte generate create ${model.id} --prompt "${prompt.replace(/"/g, '\\"')}" --wait`;
    }
    if (method === "skill") {
      return `/mitte:generate model=${model.id} prompt="${prompt.replace(/"/g, '\\"')}"`;
    }
    return `@${agent.id} generate "${prompt}"`;
  }, [method, agent, model, prompt]);

  return (
    <div className="mt-8 grid w-full gap-4 md:grid-cols-[1fr_360px]">
      <div
        className="relative flex min-h-[280px] flex-col rounded-xl"
        style={{
          background: "var(--cm-panel)",
          border: "1px solid var(--cm-border)",
        }}
      >
        <div
          className="flex flex-wrap items-center justify-between gap-2 px-4 py-3"
          style={{ borderBottom: "1px solid var(--cm-border)" }}
        >
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 text-[12px] text-[var(--cm-fg-faint)]">
              <SparkleIcon className="size-3.5" />
              <span>Try a live (mock) job</span>
            </div>
            <span
              aria-hidden
              className="h-3 w-px"
              style={{ background: "var(--cm-border)" }}
            />
            <div className="flex items-center gap-1">
              {methods.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMethod(m.id)}
                  className="cursor-pointer rounded-full px-2 py-0.5 text-[11px] uppercase tracking-wide transition-colors"
                  style={
                    m.id === method
                      ? {
                          background: "var(--cm-surface-strong)",
                          color: "var(--cm-fg)",
                        }
                      : { color: "var(--cm-fg-faint)" }
                  }
                >
                  as {m.label}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            {models.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setModelId(m.id)}
                className={cn(
                  "cursor-pointer rounded-full px-2.5 py-1 text-[11.5px] transition-colors",
                  m.id === modelId
                    ? ""
                    : "text-[var(--cm-fg-muted)] hover:bg-[var(--cm-surface)] hover:text-[var(--cm-fg)]"
                )}
                style={
                  m.id === modelId
                    ? {
                        background: "var(--cm-pill-bg)",
                        color: "var(--cm-pill-fg)",
                      }
                    : undefined
                }
              >
                {m.name}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-1 flex-col p-4">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            rows={3}
            placeholder="Describe what you want to generate…"
            disabled={busy}
            className="w-full resize-none bg-transparent text-[14px] leading-6 outline-none placeholder:text-[var(--cm-fg-faint)] disabled:opacity-60"
            style={{ color: "var(--cm-fg)" }}
          />

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onSubmit}
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-md px-3 text-[13px] font-medium transition-colors hover:opacity-90"
              style={
                busy
                  ? {
                      background: "var(--cm-surface-strong)",
                      color: "var(--cm-fg)",
                    }
                  : {
                      background: "var(--cm-pill-bg)",
                      color: "var(--cm-pill-fg)",
                    }
              }
            >
              {busy ? (
                <>
                  <StopIcon className="size-3.5" /> Cancel
                </>
              ) : (
                <>
                  <PlayIcon className="size-3.5" /> Generate
                </>
              )}
            </button>
            {job && job.status !== "queued" && job.status !== "running" && (
              <button
                type="button"
                onClick={reset}
                className="inline-flex h-9 cursor-pointer items-center rounded-md px-3 text-[13px] text-[var(--cm-fg-muted)] transition-colors hover:bg-[var(--cm-surface)] hover:text-[var(--cm-fg)]"
              >
                Reset
              </button>
            )}
            <span className="ml-auto text-[11.5px] text-[var(--cm-fg-faint)]">
              {model.kind === "video" ? "Video" : "Image"} · est{" "}
              {model.estimateSeconds}s
            </span>
          </div>

          <div
            className="mt-4 rounded-md border p-3 font-mono text-[11.5px] leading-5"
            style={{
              background: "var(--cm-code-bg)",
              borderColor: "var(--cm-border)",
              color: "var(--cm-fg-muted)",
            }}
          >
            <div className="flex items-center justify-between">
              <span className="text-[var(--cm-fg-faint)]">$ command</span>
              <span className="text-[var(--cm-fg-faint)]">
                {method.toUpperCase()}
              </span>
            </div>
            <div className="mt-1 break-all" style={{ color: "var(--cm-fg)" }}>
              {commandPreview}
            </div>
          </div>
        </div>
      </div>

      <div
        className="relative flex min-h-[280px] flex-col overflow-hidden rounded-xl"
        style={{
          background: "var(--cm-panel)",
          border: "1px solid var(--cm-border)",
        }}
      >
        <JobView job={job} />
      </div>
    </div>
  );
};

const statusBadge = (status: MockJob["status"]) => {
  const map: Record<MockJob["status"], { label: string; color: string }> = {
    idle: { label: "idle", color: "var(--cm-fg-faint)" },
    queued: { label: "queued", color: "#8b9cff" },
    running: { label: "running", color: "#ffd479" },
    completed: { label: "completed", color: "var(--cm-tip)" },
    failed: { label: "cancelled", color: "#ff7a7a" },
  };
  return map[status];
};

const JobView = ({ job }: { job: MockJob | null }) => {
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [job?.logs.length]);

  if (!job) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-2 p-6 text-center">
        <SparkleIcon className="size-5 text-[var(--cm-fg-faint)]" />
        <p className="text-[13px] text-[var(--cm-fg-muted)]">
          Hit Generate and watch the mock job stream.
        </p>
        <p className="text-[11.5px] text-[var(--cm-fg-faint)]">
          Real CDN result attached at the end.
        </p>
      </div>
    );
  }

  const badge = statusBadge(job.status);

  return (
    <div className="flex h-full flex-col">
      <div
        className="flex items-center justify-between px-4 py-3 text-[12px]"
        style={{ borderBottom: "1px solid var(--cm-border)" }}
      >
        <div className="flex items-center gap-2">
          <span
            className="size-1.5 rounded-full"
            style={{ background: badge.color }}
          />
          <span className="text-[var(--cm-fg)]">{badge.label}</span>
          <span className="text-[var(--cm-fg-faint)]">·</span>
          <span className="font-mono text-[var(--cm-fg-faint)]">{job.id}</span>
        </div>
        <span className="font-mono text-[11.5px] text-[var(--cm-fg-faint)]">
          {formatMs(
            (job.logs.length > 0
              ? job.logs[job.logs.length - 1].ts
              : Date.now() - job.startedAt) || 0
          )}
        </span>
      </div>

      <div className="px-4 pt-3">
        <div
          className="relative h-1.5 w-full overflow-hidden rounded-full"
          style={{ background: "var(--cm-surface)" }}
        >
          <motion.div
            initial={{ width: 0 }}
            animate={
              job.status === "queued" || job.status === "running"
                ? {
                    width: `${job.progress * 100}%`,
                    backgroundPosition: ["0% 50%", "200% 50%"],
                  }
                : { width: `${job.progress * 100}%` }
            }
            transition={{
              width: { duration: 0.25 },
              backgroundPosition: {
                duration: 2.4,
                repeat: Infinity,
                ease: "linear",
              },
            }}
            className="relative h-full rounded-full"
            style={
              job.status === "failed"
                ? { background: "#ff7a7a" }
                : {
                    background:
                      "linear-gradient(90deg, #ff6b6b 0%, #ffb86b 18%, #ffe26b 33%, #6bff9c 50%, #6bd0ff 66%, #b07cff 82%, #ff6b6b 100%)",
                    backgroundSize: "200% 100%",
                    boxShadow:
                      job.status === "completed"
                        ? "0 0 12px rgba(176, 124, 255, 0.35)"
                        : "0 0 8px rgba(255, 226, 107, 0.35)",
                  }
            }
          />
        </div>
      </div>

      <div
        ref={scrollRef}
        className="mx-4 mt-3 h-[120px] overflow-y-auto rounded-md border p-2 font-mono text-[11px] leading-5 [scrollbar-width:thin]"
        style={{
          background: "var(--cm-code-bg)",
          borderColor: "var(--cm-border)",
          color: "var(--cm-fg-muted)",
        }}
      >
        {job.logs.map((l, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 4, filter: "blur(3px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="flex gap-2"
          >
            <span className="shrink-0" style={{ color: "var(--cm-fg-faint)" }}>
              {formatMs(l.ts).padStart(6, " ")}
            </span>
            <span>{l.line}</span>
          </motion.div>
        ))}
      </div>

      <div className="flex-1 p-4">
        <AnimatePresence>
          {job.status === "completed" && job.resultSrc && (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="relative aspect-[4/3] w-full overflow-hidden rounded-md"
              style={{ background: "var(--cm-surface)" }}
            >
              {job.resultKind === "video" ? (
                // eslint-disable-next-line jsx-a11y/media-has-caption
                <video
                  src={job.resultSrc}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  className="h-full w-full object-cover"
                />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={job.resultSrc}
                  alt="Mock result"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

const DottedBackdrop = () => (
  <>
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0"
      style={{
        backgroundImage: "radial-gradient(var(--cm-dot) 1px, transparent 1px)",
        backgroundSize: "22px 22px",
        maskImage:
          "radial-gradient(80% 70% at 50% 30%, black 40%, transparent 100%)",
        WebkitMaskImage:
          "radial-gradient(80% 70% at 50% 30%, black 40%, transparent 100%)",
      }}
    />
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-0 h-[60vh]"
      style={{
        background:
          "radial-gradient(60% 60% at 50% 0%, var(--cm-glow), transparent 70%)",
      }}
    />
  </>
);

type McpTool = {
  name: string;
  description: string;
  args: string;
};

const mcpTools: McpTool[] = [
  {
    name: "mitte_list_models",
    description:
      "Enumerate every image and video model the backend exposes. Agents call this before picking one.",
    args: "—",
  },
  {
    name: "mitte_account_info",
    description:
      "Return the currently authenticated Mitte user. Useful before kicking off a billable job.",
    args: "—",
  },
  {
    name: "mitte_generate_image",
    description:
      "Generate a cinematic image from a prompt. Polls to completion and returns the result URL + cost.",
    args: "prompt, model?",
  },
  {
    name: "mitte_generate_video",
    description:
      "Generate a cinematic video from a prompt. Polls to completion and returns the result URL + cost.",
    args: "prompt, model?",
  },
  {
    name: "mitte_get_job",
    description:
      "Fetch the current state of a previously-submitted job. Used to recover a result without re-rendering.",
    args: "job_id",
  },
];

const McpToolsSection = () => (
  <section className="mt-16 flex w-full flex-col">
    <div className="mb-4 flex items-end justify-between gap-2">
      <div>
        <h2 className="text-[18px] font-medium text-[var(--cm-fg)]">
          What the MCP server exposes
        </h2>
        <p className="text-[13px] text-[var(--cm-fg-muted)]">
          Five tools any MCP-compatible agent can call. Inputs are typed, errors
          are structured.
        </p>
      </div>
      <span className="hidden items-center gap-1 text-[11.5px] text-[var(--cm-fg-faint)] md:inline-flex">
        <ServerIcon className="size-3.5" />
        stdio transport
      </span>
    </div>

    <div
      className="overflow-hidden rounded-2xl"
      style={{
        background: "var(--cm-panel)",
        border: "1px solid var(--cm-border)",
      }}
    >
      {mcpTools.map((tool, i) => (
        <div
          key={tool.name}
          className="grid gap-3 px-5 py-4 md:grid-cols-[260px_1fr_140px] md:items-center md:gap-6"
          style={{
            borderTop: i === 0 ? "none" : "1px solid var(--cm-border)",
          }}
        >
          <code
            className="w-fit rounded-md px-2 py-1 font-mono text-[12.5px] text-[var(--cm-fg)]"
            style={{ background: "var(--cm-code-bg)" }}
          >
            {tool.name}
          </code>
          <p className="text-[13px] leading-5 text-[var(--cm-fg-muted)]">
            {tool.description}
          </p>
          <span className="font-mono text-[11.5px] text-[var(--cm-fg-faint)] md:text-right">
            {tool.args}
          </span>
        </div>
      ))}
    </div>
  </section>
);

type SkillEntry = {
  id: string;
  short: string;
  description: string;
  example: string;
};

const SHIMMER_CSS = `
@keyframes cm-shimmer-loop {
  0% { background-position: 200% 0, 0 0; }
  20%, 100% { background-position: 0 0, 0 0; }
}
.cm-shimmer {
  display: inline;
  background-image:
    linear-gradient(90deg,
      hsla(220, 100%, 58%, 0) 0,
      hsla(220, 100%, 58%, 0) calc(100% - 40ch),
      hsla(220, 100%, 58%, 1) calc(100% - 30ch),
      hsla(280, 100%, 62%, 1) calc(100% - 20ch),
      hsla(325, 100%, 58%, 1) calc(100% - 10ch),
      hsla(25, 100%, 55%, 1) calc(100% - 3ch),
      hsla(25, 100%, 55%, 0) 100%),
    linear-gradient(var(--cm-fg-muted) 0 100%);
  background-size: calc(200% + 1ch) 100%, 100% 100%;
  background-repeat: no-repeat;
  background-clip: text, text;
  -webkit-background-clip: text;
  background-position: 200% 0, 0 0;
  color: transparent;
  -webkit-text-fill-color: transparent;
}
.cm-shimmer[data-play="true"] {
  animation: cm-shimmer-loop 9s cubic-bezier(0.4, 0, 0.2, 1) infinite;
  animation-delay: calc(var(--cm-shimmer-index, 0) * 2.4s);
}
.cm-shimmer::selection {
  background: hsla(280, 100%, 62%, 1);
  color: #fff;
  -webkit-text-fill-color: #fff;
}
@media (prefers-reduced-motion: reduce) {
  .cm-shimmer[data-play="true"] {
    animation: none;
    background-position: 0 0, 0 0;
  }
}
`;

type TextShimmerProps = {
  text: string;
  index?: number;
  play?: boolean;
};

const TextShimmer = ({ text, index = 0, play = false }: TextShimmerProps) => (
  <span
    className="cm-shimmer"
    data-play={play ? "true" : undefined}
    style={{ "--cm-shimmer-index": index } as React.CSSProperties}
  >
    {text}
  </span>
);

const mitteSkills: SkillEntry[] = [
  {
    id: "/mitte:generate",
    short: "Generate",
    description:
      "Image and video generation across every Mitte model. Refines on follow-up; falls back gracefully on errors.",
    example: '"Generate a cinematic portrait of a samurai at golden hour."',
  },
  {
    id: "/mitte:soul-id",
    short: "Soul ID",
    description:
      "Train a face-faithful identity model from 5–20 photos. Returns a `soul_id` you can reference in any future generation.",
    example: '"Train a Soul ID for me from these headshots."',
  },
  {
    id: "/mitte:storyboard",
    short: "Storyboard",
    description:
      "Plan a multi-shot scene, generate keyframes, then fill in the in-between video. Chains multiple Mitte jobs.",
    example: '"Storyboard a 30-second beach product launch."',
  },
];

const SkillsSection = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [play, setPlay] = useState(false);

  useEffect(() => {
    if (play) return;
    const node = sectionRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setPlay(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [play]);

  return (
    <section ref={sectionRef} className="mt-16 mb-8 flex w-full flex-col">
      <style dangerouslySetInnerHTML={{ __html: SHIMMER_CSS }} />
      <div className="mb-4 flex items-end justify-between gap-2">
        <div>
          <h2 className="text-[18px] font-medium text-[var(--cm-fg)]">
            Skills your agent picks up
          </h2>
          <p className="text-[13px] text-[var(--cm-fg-muted)]">
            Three SKILL.md files loaded into Claude Code, Cursor, Codex, or
            anywhere else that reads markdown skills.
          </p>
        </div>
        <span className="hidden items-center gap-1 text-[11.5px] text-[var(--cm-fg-faint)] md:inline-flex">
          <FileIcon className="size-3.5" />
          SKILL.md format
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {mitteSkills.map((skill, i) => (
          <div
            key={skill.id}
            className="flex flex-col overflow-hidden rounded-2xl"
            style={{
              background: "var(--cm-panel)",
              border: "1px solid var(--cm-border)",
            }}
          >
            <div
              className="flex items-center justify-between gap-2 px-5 py-4"
              style={{ borderBottom: "1px solid var(--cm-border)" }}
            >
              <code
                className="rounded-md px-2 py-1 font-mono text-[12.5px] text-[var(--cm-fg)]"
                style={{ background: "var(--cm-code-bg)" }}
              >
                {skill.id}
              </code>
              <span className="text-[11.5px] text-[var(--cm-fg-faint)]">
                {skill.short}
              </span>
            </div>
            <div className="flex flex-1 flex-col gap-3 p-5">
              <p className="text-[13px] leading-5 text-[var(--cm-fg-muted)]">
                {skill.description}
              </p>
              <p
                className="mt-auto rounded-md p-3 text-[12px] leading-5 italic"
                style={{ background: "var(--cm-surface)" }}
              >
                <TextShimmer text={skill.example} index={i} play={play} />
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const ConnectMitte = () => {
  const [agent, setAgent] = useState<ConnectAgent>("claude");
  const [collapsed, setCollapsed] = useState(false);
  const [themeMode, setThemeMode] = usePersistentThemeMode("dark");
  const agentLayoutId = useId();
  const { copiedKey, copy } = useCopy();
  const effectiveTheme = useEffectiveTheme(themeMode);
  const agentMeta = agents.find((a) => a.id === agent) ?? agents[0];

  const themeVars =
    effectiveTheme === "dark"
      ? { ...dashboardDarkVars, ...cmDarkVars }
      : { ...dashboardLightVars, ...cmLightVars };

  return (
    <div
      className="relative flex h-dvh w-full overflow-hidden"
      style={{
        ...themeVars,
        background: "var(--cm-bg)",
        color: "var(--cm-fg)",
        colorScheme: effectiveTheme,
        fontFamily: NAV_FONT,
      }}
    >
      <DashboardSidebarNav
        collapsed={collapsed}
        onCollapsedChange={setCollapsed}
        themeMode={themeMode}
        onThemeModeChange={setThemeMode}
      />

      <div
        className="relative flex min-w-0 flex-1 flex-col"
        style={{ borderLeft: "1px solid var(--cm-border)" }}
      >
        <div
          className="relative z-20 flex h-12 shrink-0 items-center justify-between px-4"
          style={{ borderBottom: "1px solid var(--cm-border)" }}
        >
          <div className="flex items-center gap-2">
            <span
              className="text-[13px] font-medium"
              style={{ color: "var(--cm-fg)" }}
            >
              Connect
            </span>
            <span
              aria-hidden
              className="hidden h-3 w-px md:inline-block"
              style={{ background: "var(--cm-border)" }}
            />
            <span className="hidden text-[12px] text-[var(--cm-fg-faint)] md:inline">
              MCP · CLI · Skills
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/dashboard-sidebar"
              className="cursor-pointer rounded-md px-2.5 py-1 text-[12.5px] text-[var(--cm-fg-muted)] transition-colors hover:bg-[var(--cm-surface)] hover:text-[var(--cm-fg)]"
            >
              Dashboard demo
            </Link>
            <a
              href="https://github.com/mitte-ai"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex cursor-pointer items-center gap-1 rounded-md px-2.5 py-1 text-[12.5px] text-[var(--cm-fg-muted)] transition-colors hover:bg-[var(--cm-surface)] hover:text-[var(--cm-fg)]"
            >
              <GithubIcon className="size-3" />
              Github
            </a>
            <a
              href="https://mitte.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex cursor-pointer items-center gap-1 rounded-md px-2.5 py-1 text-[12.5px] text-[var(--cm-fg-muted)] transition-colors hover:bg-[var(--cm-surface)] hover:text-[var(--cm-fg)]"
            >
              mitte.ai
              <ExternalIcon className="size-3" />
            </a>
          </div>
        </div>

        <div className="relative min-h-0 flex-1 overflow-y-auto [scrollbar-color:var(--cm-border)_transparent] [scrollbar-width:thin] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[var(--cm-border)] hover:[&::-webkit-scrollbar-thumb]:bg-[var(--cm-fg-faint)] [&::-webkit-scrollbar-track]:bg-transparent">
          <DottedBackdrop />

          <main className="relative z-10 mx-auto flex w-full max-w-6xl flex-col px-4 pt-12 pb-24 md:px-8 md:pt-20">
            <Hero agent={agentMeta} />

            <div className="mt-10 flex w-full flex-col items-center gap-6">
              <div className="flex flex-col items-center gap-2">
                <span className="text-[11.5px] tracking-wide text-[var(--cm-fg-faint)] uppercase">
                  Pick your agent
                </span>
                <AgentSwitcher
                  value={agent}
                  onChange={setAgent}
                  layoutId={`cm-agent-${agentLayoutId}`}
                />
              </div>

              <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-3">
                {methods.map((m, i) => (
                  <MethodCard
                    key={m.id}
                    method={m}
                    agent={agent}
                    copiedKey={copiedKey}
                    onCopy={copy}
                    index={i}
                  />
                ))}
              </div>
            </div>

            <section className="mt-16 flex w-full flex-col">
              <div className="mb-4 flex items-end justify-between gap-2">
                <div>
                  <h2 className="text-[18px] font-medium text-[var(--cm-fg)]">
                    Live mock playground
                  </h2>
                  <p className="text-[13px] text-[var(--cm-fg-muted)]">
                    A real-looking job runner — same flow, no API keys.
                  </p>
                </div>
                <span className="hidden items-center gap-1 text-[11.5px] text-[var(--cm-fg-faint)] md:inline-flex">
                  <ArrowRightIcon className="size-3.5" />
                  fully local mock
                </span>
              </div>
              <Playground agent={agentMeta} />
            </section>

            <McpToolsSection />
            <SkillsSection />
          </main>
        </div>
      </div>
    </div>
  );
};

export default ConnectMitte;
