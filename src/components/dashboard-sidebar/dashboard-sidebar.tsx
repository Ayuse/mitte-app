"use client";

import Link from "next/link";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useId, useState } from "react";

import { cn } from "@/utils/helpers";

const spring = { type: "spring" as const, bounce: 0.1, duration: 0.3 };
const springFast = { type: "spring" as const, bounce: 0.1, duration: 0.2 };

const SIDEBAR_OPEN = 240;
const SIDEBAR_RAIL = 56;

type IconProps = { className?: string };

const HouseIcon = ({ className }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
    className={className}
  >
    <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
    <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
  </svg>
);

const LibraryIcon = ({ className }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
    className={className}
  >
    <path d="m16 6 4 14" />
    <path d="M12 6v14" />
    <path d="M8 8v12" />
    <path d="M4 4v16" />
  </svg>
);

const HeartIcon = ({ className }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
    className={className}
  >
    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
  </svg>
);

const ShapesIcon = ({ className }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
    className={className}
  >
    <path d="M8.3 10a.7.7 0 0 1-.626-1.079L11.4 3a.7.7 0 0 1 1.198-.043L16.3 8.9a.7.7 0 0 1-.572 1.1Z" />
    <rect x="3" y="14" width="7" height="7" rx="1" />
    <circle cx="17.5" cy="17.5" r="3.5" />
  </svg>
);

const PencilRulerIcon = ({ className }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
    className={className}
  >
    <path d="M13 7 8.7 2.7a2.41 2.41 0 0 0-3.4 0L2.7 5.3a2.41 2.41 0 0 0 0 3.4L7 13" />
    <path d="m8 6 2-2" />
    <path d="m18 16 2-2" />
    <path d="m17 11 4.3 4.3c.94.94.94 2.46 0 3.4l-2.6 2.6c-.94.94-2.46.94-3.4 0L11 17" />
    <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
    <path d="m15 5 4 4" />
  </svg>
);

const PaperclipIcon = ({ className }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
    className={className}
  >
    <path d="M13.234 20.252 21 12.3" />
    <path d="m16 6-8.414 8.586a2 2 0 0 0 0 2.828 2 2 0 0 0 2.828 0l8.414-8.586a4 4 0 0 0 0-5.656 4 4 0 0 0-5.656 0l-8.415 8.585a6 6 0 1 0 8.486 8.486" />
  </svg>
);

const TrashIcon = ({ className }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
    className={className}
  >
    <path d="M3 6h18" />
    <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
    <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
    <line x1="10" x2="10" y1="11" y2="17" />
    <line x1="14" x2="14" y1="11" y2="17" />
  </svg>
);

const FolderPlusIcon = ({ className }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
    className={className}
  >
    <path d="M12 10v6" />
    <path d="M9 13h6" />
    <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
  </svg>
);

const SidebarToggleIcon = ({ className }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden
    className={className}
  >
    <path d="M19.25 7A2.25 2.25 0 0 0 17 4.75H7A2.25 2.25 0 0 0 4.75 7v10A2.25 2.25 0 0 0 7 19.25h10A2.25 2.25 0 0 0 19.25 17zm-12 9V8a.75.75 0 0 1 1.5 0v8a.75.75 0 0 1-1.5 0m13.5 1A3.75 3.75 0 0 1 17 20.75H7A3.75 3.75 0 0 1 3.25 17V7A3.75 3.75 0 0 1 7 3.25h10A3.75 3.75 0 0 1 20.75 7z" />
  </svg>
);

const SunIcon = ({ className }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden
    className={className}
  >
    <path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0-5a1 1 0 0 1 1 1v2a1 1 0 1 1-2 0V3a1 1 0 0 1 1-1Zm0 17a1 1 0 0 1 1 1v2a1 1 0 1 1-2 0v-2a1 1 0 0 1 1-1ZM4.22 4.22a1 1 0 0 1 1.42 0l1.4 1.42A1 1 0 1 1 5.64 7.05l-1.42-1.4a1 1 0 0 1 0-1.43Zm12.72 12.72a1 1 0 0 1 1.42 0l1.4 1.42a1 1 0 0 1-1.4 1.42l-1.42-1.4a1 1 0 0 1 0-1.44ZM2 12a1 1 0 0 1 1-1h2a1 1 0 1 1 0 2H3a1 1 0 0 1-1-1Zm17 0a1 1 0 0 1 1-1h2a1 1 0 1 1 0 2h-2a1 1 0 0 1-1-1ZM5.64 16.95a1 1 0 0 1 0 1.42l-1.42 1.4a1 1 0 1 1-1.4-1.4l1.4-1.42a1 1 0 0 1 1.42 0Zm12.72-12.72a1 1 0 0 1 0 1.42l-1.42 1.4a1 1 0 0 1-1.4-1.4l1.4-1.42a1 1 0 0 1 1.42 0Z" />
  </svg>
);

const MoonIcon = ({ className }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden
    className={className}
  >
    <path d="M21.64 13.65A9 9 0 1 1 10.35 2.36a7 7 0 0 0 11.29 11.29Z" />
  </svg>
);

const SystemIcon = ({ className }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden
    className={className}
  >
    <path d="M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-5v2h2a1 1 0 1 1 0 2H10a1 1 0 1 1 0-2h2v-2H5a2 2 0 0 1-2-2V5Zm2 0v10h14V5H5Z" />
  </svg>
);

const strokeIcon = (paths: React.ReactNode) => (props: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
    className={props.className}
  >
    {paths}
  </svg>
);

const PlusIcon = strokeIcon(
  <>
    <path d="M5 12h14" />
    <path d="M12 5v14" />
  </>
);

const ArrowRightIcon = strokeIcon(
  <>
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </>
);

const ChevronUpIcon = strokeIcon(<path d="m18 15-6-6-6 6" />);

const MousePointerIcon = strokeIcon(
  <path d="M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z" />
);

const ImagesIcon = strokeIcon(
  <>
    <path d="M18 22H4a2 2 0 0 1-2-2V6" />
    <path d="m22 13-1.296-1.296a2.41 2.41 0 0 0-3.408 0L11 18" />
    <circle cx={12} cy={8} r={2} />
    <rect width={16} height={16} x={6} y={2} rx={2} />
  </>
);

const SquareIcon = strokeIcon(
  <rect width={18} height={18} x={3} y={3} rx={2} />
);

const MaximizeIcon = strokeIcon(
  <>
    <path d="M8 3H5a2 2 0 0 0-2 2v3" />
    <path d="M21 8V5a2 2 0 0 0-2-2h-3" />
    <path d="M3 16v3a2 2 0 0 0 2 2h3" />
    <path d="M16 21h3a2 2 0 0 0 2-2v-3" />
  </>
);

const GlobeIcon = strokeIcon(
  <>
    <circle cx={12} cy={12} r={10} />
    <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
    <path d="M2 12h20" />
  </>
);

const InfoIcon = strokeIcon(
  <>
    <circle cx={12} cy={12} r={10} />
    <path d="M12 16v-4" />
    <path d="M12 8h.01" />
  </>
);

const CodeIcon = strokeIcon(
  <>
    <polyline points="16 18 22 12 16 6" />
    <polyline points="8 6 2 12 8 18" />
  </>
);

const UsersIcon = strokeIcon(
  <>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <path d="M16 3.128a4 4 0 0 1 0 7.744" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <circle cx={9} cy={7} r={4} />
  </>
);

const LogoIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 442 442" fill="none" aria-hidden className={className}>
    <path
      d="M212.559 110.811C215.459 102.975 226.541 102.975 229.441 110.811L255.486 181.197C256.397 183.66 258.34 185.603 260.803 186.514L331.189 212.559C339.025 215.459 339.025 226.541 331.189 229.441L260.803 255.486C258.34 256.397 256.397 258.34 255.486 260.803L229.441 331.189C226.541 339.025 215.459 339.025 212.559 331.189L186.514 260.803C185.603 258.34 183.66 256.397 181.197 255.486L110.811 229.441C102.975 226.541 102.975 215.459 110.811 212.559L181.197 186.514C183.66 185.603 185.603 183.66 186.514 181.197L212.559 110.811Z"
      fill="currentColor"
    />
    <rect
      x="11.5"
      y="11.5"
      width="419"
      height="419"
      rx="138.5"
      stroke="currentColor"
      strokeWidth={23}
    />
  </svg>
);

const XIcon = ({ className }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden
    className={className}
  >
    <path d="M17.089 4h2.715l-5.93 6.777L20.85 20h-5.462l-4.28-5.592L6.215 20H3.496l6.342-7.25L3.15 4h5.6l3.865 5.112zm-.954 14.377h1.503L7.932 5.538H6.315z" />
  </svg>
);

export type ThemeMode = "dark" | "light" | "system";
export type EffectiveTheme = "dark" | "light";

export const darkVars: React.CSSProperties = {
  "--ds-panel-bg": "#050910",
  "--ds-sidebar-bg": "transparent",
  "--ds-main-bg": "transparent",
  "--ds-fg": "#ffffff",
  "--ds-fg-muted": "rgba(255,255,255,0.70)",
  "--ds-fg-faint": "rgba(255,255,255,0.45)",
  "--ds-surface": "rgba(255,255,255,0.04)",
  "--ds-surface-strong": "rgba(125,145,200,0.14)",
  "--ds-border": "rgba(255,255,255,0.06)",
  "--ds-accent": "#fb7185",
  "--ds-rail-glow":
    "radial-gradient(40vh at calc(100% + 100px) 65%, rgba(126, 33, 50, 0.157), transparent)",
  "--ds-main-glow":
    "radial-gradient(60vh at 50% 110%, rgba(126, 33, 50, 0.10), transparent 60%)",
  "--ds-card-bg": "rgb(24, 29, 35)",
} as React.CSSProperties;

export const lightVars: React.CSSProperties = {
  "--ds-panel-bg": "#ffffff",
  "--ds-sidebar-bg": "transparent",
  "--ds-main-bg": "transparent",
  "--ds-fg": "#0f172a",
  "--ds-fg-muted": "rgba(15,23,42,0.60)",
  "--ds-fg-faint": "rgba(15,23,42,0.40)",
  "--ds-surface": "rgba(15,23,42,0.04)",
  "--ds-surface-strong": "rgba(15,23,42,0.07)",
  "--ds-border": "rgba(15,23,42,0.08)",
  "--ds-accent": "#e11d48",
  "--ds-rail-glow":
    "radial-gradient(40vh at calc(100% + 100px) 65%, rgba(244, 63, 94, 0.08), transparent)",
  "--ds-main-glow":
    "radial-gradient(60vh at 50% 110%, rgba(244, 63, 94, 0.06), transparent 60%)",
  "--ds-card-bg": "#ffffff",
} as React.CSSProperties;

const NAV_FONT_FAMILY =
  'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';

const THEME_MODE_STORAGE_KEY = "ayoshina:theme-mode";

const isThemeMode = (value: unknown): value is ThemeMode =>
  value === "dark" || value === "light" || value === "system";

export const usePersistentThemeMode = (
  defaultMode: ThemeMode = "dark"
): [ThemeMode, (mode: ThemeMode) => void] => {
  const [mode, setMode] = useState<ThemeMode>(defaultMode);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const stored = window.localStorage.getItem(THEME_MODE_STORAGE_KEY);
    if (isThemeMode(stored)) setMode(stored);
  }, []);

  const setPersistentMode = useCallback((next: ThemeMode) => {
    setMode(next);
    if (typeof window !== "undefined") {
      window.localStorage.setItem(THEME_MODE_STORAGE_KEY, next);
    }
  }, []);

  return [mode, setPersistentMode];
};

export const useEffectiveTheme = (mode: ThemeMode): EffectiveTheme => {
  const [systemDark, setSystemDark] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    setSystemDark(mq.matches);
    const handler = (e: MediaQueryListEvent) => setSystemDark(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);
  if (mode === "system") return systemDark ? "dark" : "light";
  return mode;
};

type ThemeSwitchProps = {
  layoutId: string;
  value: ThemeMode;
  onChange: (mode: ThemeMode) => void;
  direction?: "row" | "column";
};

const ThemeSwitch = ({
  layoutId,
  value,
  onChange,
  direction = "row",
}: ThemeSwitchProps) => {
  const options = [
    { id: "dark" as const, icon: MoonIcon, label: "Dark theme" },
    { id: "light" as const, icon: SunIcon, label: "Light theme" },
    { id: "system" as const, icon: SystemIcon, label: "System theme" },
  ];

  return (
    <div
      className={cn(
        "relative flex w-full gap-0.5 rounded-md p-0.5",
        direction === "column" && "flex-col"
      )}
      style={{ background: "var(--ds-surface)" }}
    >
      {options.map(({ id, icon: Icon, label }) => (
        <button
          key={id}
          type="button"
          aria-label={label}
          aria-pressed={value === id}
          onClick={() => onChange(id)}
          className="relative flex h-7 w-full cursor-pointer items-center justify-center rounded transition-colors hover:text-[var(--ds-fg)]"
          style={{
            color: value === id ? "var(--ds-fg)" : "var(--ds-fg-muted)",
          }}
        >
          {value === id && (
            <motion.span
              layoutId={layoutId}
              transition={spring}
              className="absolute inset-0 rounded shadow-[inset_0_0_0_1px_var(--ds-border)]"
              style={{ background: "var(--ds-surface-strong)" }}
              aria-hidden
            />
          )}
          <Icon className="relative z-10 size-4" />
        </button>
      ))}
    </div>
  );
};

type NavItem = {
  id: string;
  label: string;
  icon: (props: IconProps) => React.ReactElement;
  badge?: string;
};

const primaryItems: NavItem[] = [
  { id: "home", label: "Home", icon: HouseIcon },
  { id: "assets", label: "Assets", icon: LibraryIcon },
  { id: "favorites", label: "Favorites", icon: HeartIcon },
  { id: "presets", label: "Presets", icon: ShapesIcon, badge: "*" },
  { id: "editor", label: "Editor", icon: PencilRulerIcon },
];

const libraryItems: NavItem[] = [
  { id: "uploads", label: "Uploads", icon: PaperclipIcon },
  { id: "trash", label: "Trash", icon: TrashIcon },
];

type NavRowProps = {
  item: NavItem;
  isActive: boolean;
  collapsed: boolean;
  onSelect: () => void;
  index: number;
};

const NavRow = ({
  item,
  isActive,
  collapsed,
  onSelect,
  index,
}: NavRowProps) => {
  const Icon = item.icon;

  return (
    <li>
      <button
        type="button"
        onClick={onSelect}
        aria-current={isActive ? "page" : undefined}
        title={collapsed ? item.label : undefined}
        className={cn(
          "group relative flex w-full items-center gap-3 overflow-hidden rounded-md px-3 py-2 text-[14px] leading-none transition-colors select-none",
          isActive
            ? "cursor-default"
            : "cursor-pointer hover:bg-[var(--ds-surface)] hover:text-[var(--ds-fg)]"
        )}
        style={{
          background: isActive ? "var(--ds-surface-strong)" : undefined,
          color: isActive ? "var(--ds-fg)" : "var(--ds-fg-muted)",
        }}
      >
        <Icon className="size-[18px] shrink-0" />

        <AnimatePresence initial={false}>
          {!collapsed && (
            <motion.span
              key="label"
              initial={{ opacity: 0, filter: "blur(4px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, filter: "blur(4px)" }}
              transition={{ ...spring, delay: 0.05 + index * 0.025 }}
              className="min-w-0 flex-1 truncate text-left whitespace-nowrap"
            >
              {item.label}
            </motion.span>
          )}
        </AnimatePresence>

        <AnimatePresence initial={false}>
          {!collapsed && item.badge && (
            <motion.span
              key="badge"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ ...spring, delay: 0.05 + index * 0.025 }}
              className="text-[12px]"
              style={{ color: "var(--ds-accent)" }}
            >
              {item.badge}
            </motion.span>
          )}
        </AnimatePresence>
      </button>
    </li>
  );
};

type DashboardSidebarNavProps = {
  collapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
  themeMode: ThemeMode;
  onThemeModeChange: (mode: ThemeMode) => void;
  className?: string;
};

export const DashboardSidebarNav = ({
  collapsed = false,
  onCollapsedChange,
  themeMode,
  onThemeModeChange,
  className,
}: DashboardSidebarNavProps) => {
  const [activeId, setActiveId] = useState("home");
  const layoutId = useId();

  return (
    <motion.nav
      aria-label="Dashboard navigation"
      initial={false}
      animate={{ width: collapsed ? SIDEBAR_RAIL : SIDEBAR_OPEN }}
      transition={spring}
      className={cn(
        "relative flex h-full shrink-0 flex-col overflow-hidden text-[14px] antialiased",
        className
      )}
      style={{
        background: "var(--ds-rail-glow)",
        color: "var(--ds-fg)",
        fontFamily: NAV_FONT_FAMILY,
      }}
    >
      <div
        className={cn(
          "flex h-13 shrink-0 items-center px-3",
          collapsed ? "justify-center" : "justify-between"
        )}
      >
        {!collapsed && (
          <button
            type="button"
            aria-label="Home"
            className="flex size-7 cursor-pointer items-center justify-center rounded-md transition-colors hover:bg-[var(--ds-surface)]"
          >
            <LogoIcon className="block size-[22px]" />
          </button>
        )}
        <button
          type="button"
          onClick={() => onCollapsedChange?.(!collapsed)}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="group/toggle flex size-7 cursor-pointer items-center justify-center rounded-md transition-colors hover:bg-[var(--ds-surface)]"
          style={{ color: "var(--ds-fg-muted)" }}
        >
          <SidebarToggleIcon className="size-5 shrink-0 transition-transform duration-200 group-hover/toggle:scale-[1.15]" />
        </button>
      </div>

      <ul className="flex flex-col gap-px px-2">
        {primaryItems.map((item, index) => (
          <NavRow
            key={item.id}
            item={item}
            isActive={activeId === item.id}
            collapsed={collapsed}
            onSelect={() => setActiveId(item.id)}
            index={index}
          />
        ))}
      </ul>

      <div className="mt-5 flex min-h-0 flex-1 flex-col">
        <motion.p
          aria-hidden={collapsed}
          initial={false}
          animate={{
            opacity: collapsed ? 0 : 1,
            height: collapsed ? 0 : 28,
          }}
          transition={collapsed ? springFast : { ...spring, delay: 0.1 }}
          className="flex items-center overflow-hidden px-3 text-[12px] leading-none"
          style={{ color: "var(--ds-fg-faint)" }}
        >
          Library
        </motion.p>

        <ul className="flex flex-col gap-px px-2">
          {libraryItems.map((item, index) => (
            <NavRow
              key={item.id}
              item={item}
              isActive={activeId === item.id}
              collapsed={collapsed}
              onSelect={() => setActiveId(item.id)}
              index={primaryItems.length + index}
            />
          ))}

          <li>
            <button
              type="button"
              title={collapsed ? "Create folder" : undefined}
              className={cn(
                "group flex w-full cursor-pointer items-center gap-3 overflow-hidden rounded-md px-3 py-2 text-[14px] leading-none transition-colors hover:bg-[var(--ds-surface)] hover:text-[var(--ds-fg)]",
                !collapsed && "mt-1 border border-dashed"
              )}
              style={{
                color: "var(--ds-fg-muted)",
                borderColor: collapsed ? undefined : "var(--ds-border)",
              }}
            >
              <FolderPlusIcon className="size-[18px] shrink-0" />
              <AnimatePresence initial={false}>
                {!collapsed && (
                  <motion.span
                    key="label"
                    initial={{ opacity: 0, filter: "blur(4px)" }}
                    animate={{ opacity: 1, filter: "blur(0px)" }}
                    exit={{ opacity: 0, filter: "blur(4px)" }}
                    transition={{
                      ...spring,
                      delay:
                        0.05 +
                        (primaryItems.length + libraryItems.length) * 0.025,
                    }}
                    className="min-w-0 flex-1 truncate text-left whitespace-nowrap"
                  >
                    Create Folder
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </li>
        </ul>
      </div>

      <div className="p-2" style={{ borderTop: "1px solid var(--ds-border)" }}>
        <ThemeSwitch
          layoutId={`dashboard-theme-${layoutId}`}
          value={themeMode}
          onChange={onThemeModeChange}
          direction={collapsed ? "column" : "row"}
        />
      </div>
    </motion.nav>
  );
};

type ContentPill = {
  icon: (props: IconProps) => React.ReactElement;
  label: string;
};

const promptPills: ContentPill[] = [
  { icon: ImagesIcon, label: "2 images" },
  { icon: SquareIcon, label: "1:1" },
  { icon: MaximizeIcon, label: "2K" },
];

const promptExamples = [
  "replace the man in the photo with the man in the second photo",
  "make the sky purple and add a streak of lightning",
  "create a cinematic portrait of a samurai at golden hour",
  "turn this photo into a 3D Pixar-style cartoon",
  "design a minimalist logo for a coffee shop called Bean Voyage",
];

const AnimatedPromptInput = () => {
  const [value, setValue] = useState("");
  const [focused, setFocused] = useState(false);
  const [exampleIndex, setExampleIndex] = useState(0);

  const showAnimation = !focused && value === "";

  useEffect(() => {
    if (!showAnimation) return;
    const id = setInterval(() => {
      setExampleIndex((i) => (i + 1) % promptExamples.length);
    }, 3200);
    return () => clearInterval(id);
  }, [showAnimation]);

  return (
    <div className="relative min-h-[80px] w-full flex-1">
      <AnimatePresence mode="wait" initial={false}>
        {showAnimation && (
          <motion.div
            key={exampleIndex}
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.018 } },
              exit: { opacity: 0, transition: { duration: 0.2 } },
            }}
            className="pointer-events-none absolute inset-0 pt-1.5 text-[14px] leading-5"
            style={{ color: "var(--ds-fg-faint)" }}
          >
            {Array.from(promptExamples[exampleIndex]).map((char, i) =>
              char === " " ? (
                <span key={i}> </span>
              ) : (
                <motion.span
                  key={i}
                  variants={{
                    hidden: { opacity: 0, x: -4, filter: "blur(4px)" },
                    visible: { opacity: 1, x: 0, filter: "blur(0px)" },
                  }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  style={{ display: "inline-block" }}
                >
                  {char}
                </motion.span>
              )
            )}
          </motion.div>
        )}
      </AnimatePresence>
      <textarea
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        rows={4}
        className="relative min-h-[80px] w-full resize-none bg-transparent pt-1.5 text-[14px] leading-5 outline-none"
        style={{ color: "var(--ds-fg)" }}
      />
    </div>
  );
};

const PromptPanel = () => {
  const [hovered, setHovered] = useState<string | null>(null);
  const layoutId = useId();
  const indicatorId = `prompt-hover-${layoutId}`;

  const indicator = (id: string) =>
    hovered === id ? (
      <motion.span
        layoutId={indicatorId}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={spring}
        className="absolute inset-0 rounded-md shadow-[inset_0_0_0_1px_var(--ds-border)]"
        style={{ background: "var(--ds-surface-strong)" }}
        aria-hidden
      />
    ) : null;

  return (
    <div className="relative w-full max-w-[640px]">
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-x-28 -inset-y-20"
        style={{
          background:
            "radial-gradient(50% 50% at 50% 50%, rgba(244, 63, 94, 0.14), transparent 70%)",
        }}
      />
      <div
        className="relative w-full rounded-2xl p-3"
        style={{
          background: "var(--ds-card-bg)",
          border: "1px solid var(--ds-border)",
        }}
      >
        <div className="flex items-start gap-2">
          <button
            type="button"
            aria-label="Add"
            className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-md transition-colors hover:bg-[var(--ds-surface-strong)]"
            style={{ color: "var(--ds-fg-muted)" }}
          >
            <PlusIcon className="size-[18px]" />
          </button>
          <AnimatedPromptInput />
        </div>

        <div
          className="mt-3 flex items-center justify-between gap-2"
          onMouseLeave={() => setHovered(null)}
        >
          <button
            type="button"
            onMouseEnter={() => setHovered("face-swap")}
            className="relative flex shrink-0 cursor-pointer items-center gap-1.5 rounded-md px-2 py-1.5"
            style={{ color: "var(--ds-fg)" }}
          >
            {indicator("face-swap")}
            <MousePointerIcon className="relative z-10 size-[18px]" />
            <span className="relative z-10 text-[13px]">Face Swap</span>
          </button>

          <div className="flex min-w-0 flex-1 items-center gap-1 overflow-x-auto">
            <button
              type="button"
              aria-label="Attach"
              onMouseEnter={() => setHovered("paperclip")}
              className="relative flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-md"
              style={{ color: "var(--ds-fg-muted)" }}
            >
              {indicator("paperclip")}
              <PaperclipIcon className="relative z-10 size-[18px]" />
            </button>

            {promptPills.map(({ icon: Icon, label }) => (
              <button
                key={label}
                type="button"
                onMouseEnter={() => setHovered(label)}
                className="relative flex shrink-0 cursor-pointer items-center gap-1.5 rounded-md px-2 py-1.5"
                style={{ color: "var(--ds-fg-muted)" }}
              >
                {indicator(label)}
                <Icon className="relative z-10 size-[18px]" />
                <span className="relative z-10 text-[13px]">{label}</span>
              </button>
            ))}

            <button
              type="button"
              aria-label="Public"
              onMouseEnter={() => setHovered("globe")}
              className="relative flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-md"
              style={{ color: "var(--ds-fg-muted)" }}
            >
              {indicator("globe")}
              <GlobeIcon className="relative z-10 size-[18px]" />
            </button>
          </div>

          <button
            type="button"
            aria-label="Options"
            onMouseEnter={() => setHovered(null)}
            className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-md transition-colors hover:bg-[var(--ds-surface-strong)]"
            style={{ color: "var(--ds-fg-muted)" }}
          >
            <ChevronUpIcon className="size-[18px]" />
          </button>

          <button
            type="button"
            aria-label="Send"
            onMouseEnter={() => setHovered(null)}
            className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-md bg-blue-500 text-white transition-colors hover:bg-blue-600"
          >
            <ArrowRightIcon className="size-[18px]" />
          </button>
        </div>
      </div>
    </div>
  );
};

type FooterLink = {
  label: string;
  icon: (props: IconProps) => React.ReactElement;
  href?: string;
};

const footerLinks: FooterLink[] = [
  { label: "@mitte_ai", icon: XIcon, href: "https://x.com/mitte_ai" },
  { label: "About us", icon: InfoIcon },
  { label: "Careers", icon: CodeIcon, href: "#" },
  { label: "Creators Program", icon: UsersIcon, href: "#" },
];

const FlowFooter = () => (
  <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
    {footerLinks.map(({ label, icon: Icon, href }) => {
      const Tag = href ? "a" : "span";
      return (
        <Tag
          key={label}
          href={href}
          target={href ? "_blank" : undefined}
          rel={href ? "noopener noreferrer" : undefined}
          className="flex cursor-pointer items-center gap-1.5 text-[13px] transition-colors hover:text-[var(--ds-fg)]"
          style={{ color: "var(--ds-fg-muted)" }}
        >
          <Icon className="size-4" />
          {label}
        </Tag>
      );
    })}
  </div>
);

type MediaKind = "image" | "video";
type ContentCard = {
  title: string;
  description: string;
  src: string;
  kind: MediaKind;
};

const featuredModels: ContentCard[] = [
  {
    title: "Seedance 2",
    description:
      "State of the art video model from BytePlus. Available for all paid plans.",
    src: "https://cdn.mitte.ai/mitte-prod/u/yghBv272/attachments/e6ee33bf-c033-47f6-a9f7-5034005cad02__61605aac-bf09-48a7-ac13-e7090fa6717f.mp4?width=500",
    kind: "video",
  },
  {
    title: "GPT Image 2",
    description: "OpenAI's latest image model",
    src: "https://cdn.mitte.ai/mitte-prod/u/yghBv272/image/ae9b8d99-e639-4233-8497-368e0ed34e49.jpg?width=500&quality=90",
    kind: "image",
  },
  {
    title: "Nano Banana 2",
    description:
      "Google's new state-of-the-art image generation and editing model",
    src: "https://cdn.mitte.ai/mitte-prod/u/yghBv272/image/d65bf088-97db-4f3a-bb8d-fc338a1f1210.jpg?width=500&quality=90",
    kind: "image",
  },
  {
    title: "Veo 3.1",
    description:
      "The latest state-of-the-art video generation model from Google DeepMind",
    src: "https://cdn.mitte.ai/mitte-prod/u/yghBv272/attachments/uploads/1a933cbf-c986-4c80-8d08-ee092ed16fdf.mp4?width=500",
    kind: "video",
  },
];

const popularPresets: ContentCard[] = [
  {
    title: "Create Cinematic Scenes",
    description:
      "Create videos with European arthouse / premium American drama film style",
    src: "https://cdn.mitte.ai/mitte-prod/vangogh/video_concat/bfa2b0ec-3e6c-491c-bd28-29cecb488931.mp4?width=500&mute=",
    kind: "video",
  },
  {
    title: "Create 3D Cartoons",
    description: "Feature-film quality animation films",
    src: "https://cdn.mitte.ai/mitte-prod/u/yghBv272/video/5b5fc4cd-58bc-4d98-8527-4fcd32100055.mp4?width=500&mute=",
    kind: "video",
  },
  {
    title: "Create UGC Ads",
    description: "Authentic creator-style product testimonials",
    src: "https://cdn.mitte.ai/mitte-prod/u/yghBv272/video/feae6645-24f8-4178-933b-1b7fb5eb0f49.mp4?width=500&mute=",
    kind: "video",
  },
  {
    title: "Create Anime Films",
    description: "Studio quality animations",
    src: "https://cdn.mitte.ai/mitte-prod/vangogh/video_cut/fd4b935e-9290-477e-a643-7bbefc3b2e02.mp4?width=500&mute=",
    kind: "video",
  },
  {
    title: "Create Brand Films",
    description: "Cinematic multi-scene brand anthems",
    src: "https://cdn.mitte.ai/mitte-prod/vangogh/video_cut/0d3e2878-a038-4547-adc7-501a504d198a.mp4?width=500&mute=",
    kind: "video",
  },
  {
    title: "Create Eastern Epics",
    description: "Cinematic East Asian action animation",
    src: "https://cdn.mitte.ai/mitte-prod/vangogh/video_concat/b1a89ce5-3478-4b4b-8df7-f230312a07c1.mp4?width=500&mute=",
    kind: "video",
  },
  {
    title: "Create Music",
    description: "AI Music Generator for Creators",
    src: "https://cdn.mitte.ai/mitte-prod/u/yghBv272/attachments/41104dfd-0781-4849-9690-264c6f3980b9__b5cfa4a6-6118-49de-863d-92c75b050cfd.png?width=500&mute=&quality=90",
    kind: "image",
  },
  {
    title: "90s Style Anime",
    description: "Create old-school anime films",
    src: "https://cdn.mitte.ai/mitte-prod/u/pN1OtAX0x0/video/71bdbc21-e9a3-4cda-9f89-271df2062a9a.mp4?width=500&mute=",
    kind: "video",
  },
  {
    title: "Professional Headshot",
    description:
      "Studio-quality LinkedIn headshots that actually look like you",
    src: "https://cdn.mitte.ai/mitte-prod/vangogh/video_concat/dbb7b96e-74d6-4b2b-866d-f758a143c100.mp4?width=500&mute=",
    kind: "video",
  },
  {
    title: "Studio Portrait",
    description: "Turn your photos to film-inspired studio portraits",
    src: "https://v3b.fal.media/files/b/0a97d9a7/h76CzhXydjBzUn3NDm50v_iqwcRxtc.jpg",
    kind: "image",
  },
  {
    title: "Editorial Shoot",
    description: "Campaign-quality fashion imagery from any reference",
    src: "https://cdn.mitte.ai/mitte-prod/u/yghBv272/image/b7bb917f-2182-42d3-967b-6e84c9754d2d.jpg?width=500&mute=&quality=90",
    kind: "image",
  },
  {
    title: "Face Swap",
    description: "Instantly swap face in photos",
    src: "https://s3.mitte.ai/u/yghBv272/attachments/46906418-83fc-46fc-be89-70b35026f24e__4d4c9bcd-c0a8-4e38-8353-3f50237593f0.mp4",
    kind: "video",
  },
];

type CardGridProps = {
  title: string;
  items: ContentCard[];
};

const CardGrid = ({ title, items }: CardGridProps) => (
  <section className="mt-10 w-full">
    <h2
      className="mb-4 text-[15px] font-medium"
      style={{ color: "var(--ds-fg)" }}
    >
      {title}
    </h2>
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
      {items.map((item) => (
        <a
          key={item.title}
          className="group flex cursor-pointer flex-col gap-2 rounded-lg p-2 transition-colors hover:bg-[var(--ds-surface)]"
        >
          <div
            className="relative aspect-[4/3] w-full overflow-hidden rounded-md"
            style={{ background: "var(--ds-surface)" }}
          >
            {item.kind === "video" ? (
              // eslint-disable-next-line jsx-a11y/media-has-caption
              <video
                src={item.src}
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            )}
          </div>
          <div className="flex flex-col gap-1 px-1">
            <div className="flex items-center gap-1">
              <span
                className="truncate text-[13px] font-medium"
                style={{ color: "var(--ds-fg)" }}
              >
                {item.title}
              </span>
              <ArrowRightIcon className="size-3.5 -translate-x-1 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100" />
            </div>
            <p
              className="line-clamp-2 text-[12px] leading-4"
              style={{ color: "var(--ds-fg-muted)" }}
            >
              {item.description}
            </p>
          </div>
        </a>
      ))}
    </div>
  </section>
);

const FlowHomeContent = () => (
  <div className="relative mx-auto flex w-full max-w-5xl flex-col items-center px-6 pt-16 pb-20">
    <h1
      className="text-center text-[44px] leading-[1.05] font-medium tracking-tight md:text-[56px]"
      style={{ color: "var(--ds-fg)" }}
    >
      AI Creative Suite.
    </h1>
    <h1
      className="mb-10 text-center font-serif text-[44px] leading-[1.05] tracking-tight italic md:text-[56px]"
      style={{ color: "var(--ds-fg-muted)" }}
    >
      Built for precision.
    </h1>

    <PromptPanel />
    <FlowFooter />

    <CardGrid title="Featured Models" items={featuredModels} />
    <CardGrid title="Popular Presets" items={popularPresets} />
  </div>
);

const DashboardSidebar = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [themeMode, setThemeMode] = usePersistentThemeMode("dark");
  const effectiveTheme = useEffectiveTheme(themeMode);
  const themeVars = effectiveTheme === "dark" ? darkVars : lightVars;

  return (
    <div
      className="flex min-h-dvh w-full items-center justify-center p-[5vw]"
      style={{ background: "#fafafa", color: "#0f172a" }}
    >
      <div className="flex h-[90dvh] w-[90vw] flex-col items-center gap-4">
        <div
          className="relative flex h-full w-full flex-1 overflow-hidden rounded-xl shadow-[0_30px_80px_-40px_rgba(15,23,42,0.30),0_6px_18px_-8px_rgba(15,23,42,0.15)] [contain:paint] [transform:translateZ(0)]"
          style={{
            ...themeVars,
            background: "var(--ds-panel-bg)",
            border: "1px solid var(--ds-border)",
            color: "var(--ds-fg)",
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
            style={{ background: "var(--ds-main-bg)" }}
          >
            <div
              className="flex h-12 shrink-0 items-center justify-between px-4"
              style={{ borderBottom: "1px solid var(--ds-border)" }}
            >
              <span
                className="text-[13px] font-medium"
                style={{ color: "var(--ds-fg)" }}
              >
                Home
              </span>
              <div className="flex items-center gap-2">
                <Link
                  href="/connect-mitte"
                  className="cursor-pointer rounded-md px-2.5 py-1 text-[13px] transition-colors hover:bg-[var(--ds-surface)]"
                  style={{ color: "var(--ds-fg-muted)" }}
                >
                  Connect
                </Link>
                <button
                  type="button"
                  className="cursor-pointer rounded-md px-2.5 py-1 text-[13px] transition-colors hover:bg-[var(--ds-surface)]"
                  style={{ color: "var(--ds-fg-muted)" }}
                >
                  Pricing
                </button>
                <span
                  aria-hidden
                  className="h-4 w-px"
                  style={{ background: "var(--ds-border)" }}
                />
                <button
                  type="button"
                  className="cursor-pointer rounded-md px-2.5 py-1 text-[13px] transition-colors hover:bg-[var(--ds-surface-strong)]"
                  style={{
                    background: "var(--ds-surface)",
                    color: "var(--ds-fg)",
                  }}
                >
                  Log in
                </button>
                <button
                  type="button"
                  className="cursor-pointer rounded-md bg-blue-500 px-2.5 py-1 text-[13px] font-medium text-white transition-colors hover:bg-blue-600"
                >
                  Get started
                </button>
              </div>
            </div>

            <div className="relative min-h-0 flex-1 overflow-y-auto [scrollbar-color:var(--ds-border)_transparent] [scrollbar-width:thin] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[var(--ds-border)] hover:[&::-webkit-scrollbar-thumb]:bg-[var(--ds-fg-faint)] [&::-webkit-scrollbar-track]:bg-transparent">
              <FlowHomeContent />
            </div>
          </div>
        </div>

        <p className="text-center text-[12px] leading-4 text-neutral-500">
          Theme switcher controls light, dark, and system mode.
        </p>
      </div>
    </div>
  );
};

export default DashboardSidebar;
