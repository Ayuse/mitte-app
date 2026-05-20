"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useId, useState } from "react";

import { cn } from "@/utils/helpers";

import {
  type Client,
  clients,
  internalProjects,
} from "@/components/animated-sidebar/data";

const spring = { type: "spring" as const, bounce: 0.1, duration: 0.3 };
const springFast = { type: "spring" as const, bounce: 0.1, duration: 0.2 };

const ChevronIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden
    className={className}
  >
    <path d="M9.293 6.293a1 1 0 0 1 1.414 0l5 5a1 1 0 0 1 0 1.414l-5 5a1 1 0 0 1-1.414-1.414L13.586 12 9.293 7.707a1 1 0 0 1 0-1.414Z" />
  </svg>
);

const ExternalIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden
    className={className}
  >
    <path d="M9 6a1 1 0 0 1 1-1h7a1 1 0 0 1 1 1v7a1 1 0 1 1-2 0V8.414l-7.293 7.293a1 1 0 0 1-1.414-1.414L14.586 7H10a1 1 0 0 1-1-1Z" />
    <path d="M5 8a1 1 0 0 1 1-1h2a1 1 0 1 1 0 2H7v8h8v-1a1 1 0 1 1 2 0v2a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V8Z" />
  </svg>
);

const SearchIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden
    className={className}
  >
    <path d="M10.5 4a6.5 6.5 0 1 0 4.07 11.57l4.43 4.43 1.41-1.41-4.43-4.43A6.5 6.5 0 0 0 10.5 4Zm0 2a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Z" />
  </svg>
);

const CloseIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
    className={className}
  >
    <path d="M13 3H11C7.22876 3 5.34315 3 4.17157 4.17157C3 5.34315 3 7.22876 3 11V13C3 16.7712 3 18.6569 4.17157 19.8284C5.34315 21 7.22876 21 11 21H13C16.7712 21 18.6569 21 19.8284 19.8284C21 18.6569 21 16.7712 21 13V11C21 7.22876 21 5.34315 19.8284 4.17157C18.6569 3 16.7712 3 13 3Z" />
    <path d="M15 3V21" />
  </svg>
);

const SunIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden
    className={className}
  >
    <path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0-5a1 1 0 0 1 1 1v2a1 1 0 1 1-2 0V3a1 1 0 0 1 1-1Zm0 17a1 1 0 0 1 1 1v2a1 1 0 1 1-2 0v-2a1 1 0 0 1 1-1ZM4.22 4.22a1 1 0 0 1 1.42 0l1.4 1.42A1 1 0 1 1 5.64 7.05l-1.42-1.4a1 1 0 0 1 0-1.43Zm12.72 12.72a1 1 0 0 1 1.42 0l1.4 1.42a1 1 0 0 1-1.4 1.42l-1.42-1.4a1 1 0 0 1 0-1.44ZM2 12a1 1 0 0 1 1-1h2a1 1 0 1 1 0 2H3a1 1 0 0 1-1-1Zm17 0a1 1 0 0 1 1-1h2a1 1 0 1 1 0 2h-2a1 1 0 0 1-1-1ZM5.64 16.95a1 1 0 0 1 0 1.42l-1.42 1.4a1 1 0 1 1-1.4-1.4l1.4-1.42a1 1 0 0 1 1.42 0Zm12.72-12.72a1 1 0 0 1 0 1.42l-1.42 1.4a1 1 0 0 1-1.4-1.4l1.4-1.42a1 1 0 0 1 1.42 0Z" />
  </svg>
);

const MoonIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden
    className={className}
  >
    <path d="M21.64 13.65A9 9 0 1 1 10.35 2.36a7 7 0 0 0 11.29 11.29Z" />
  </svg>
);

const SystemIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden
    className={className}
  >
    <path d="M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-5v2h2a1 1 0 1 1 0 2H10a1 1 0 1 1 0-2h2v-2H5a2 2 0 0 1-2-2V5Zm2 0v10h14V5H5Z" />
  </svg>
);

type ClientRowProps = {
  client: Client;
  isOpen: boolean;
  onToggle: () => void;
};

const ClientRow = ({ client, isOpen, onToggle }: ClientRowProps) => {
  return (
    <li>
      <motion.button
        type="button"
        onClick={onToggle}
        initial={false}
        whileHover="hover"
        animate={isOpen ? "hover" : "rest"}
        className="group relative flex w-full items-center justify-start rounded px-2 py-[3px] text-left text-[var(--color-fg)] hover:bg-[var(--color-surface-strong)]"
      >
        <motion.span
          variants={{
            rest: { width: 0, x: -12, opacity: 0, filter: "blur(4px)" },
            hover: { width: 12, x: 0, opacity: 1, filter: "blur(0px)" },
          }}
          transition={{ ...spring, delay: 0.1 }}
          className="pointer-events-none absolute top-1/2 left-2 -translate-y-1/2 overflow-hidden"
          aria-hidden
        >
          <Image
            src={client.logo}
            alt=""
            width={12}
            height={12}
            className="aspect-square min-w-3 rounded-[2px]"
            unoptimized
          />
        </motion.span>

        <motion.span
          variants={{ rest: { paddingLeft: 0 }, hover: { paddingLeft: 20 } }}
          transition={{ ...spring, delay: 0.1 }}
          className="flex w-full items-center justify-between gap-2 text-[12px] leading-3"
        >
          <span className="truncate">{client.name}</span>
          <span className="flex items-center gap-1">
            {client.isNew && (
              <motion.span
                variants={{ rest: { x: 20 }, hover: { x: 0 } }}
                transition={spring}
                className="rounded-[2px] bg-[var(--color-surface-strong)] px-1 py-[3px] text-[10px] leading-[10px] font-[350] text-[var(--color-fg-soft)] group-hover:bg-[var(--color-base)]"
              >
                New
              </motion.span>
            )}
            <motion.span
              variants={{
                rest: { opacity: 0, rotate: 0 },
                hover: { opacity: 1, rotate: isOpen ? 90 : 0 },
              }}
              transition={spring}
              className="shrink-0"
              aria-hidden
            >
              <ChevronIcon className="size-4" />
            </motion.span>
          </span>
        </motion.span>
      </motion.button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.ul
            key="content"
            initial="closed"
            animate="open"
            exit="closed"
            variants={{
              open: {
                height: "auto",
                transition: { ...springFast, staggerChildren: 0.04 },
              },
              closed: {
                height: 0,
                transition: {
                  ...springFast,
                  staggerChildren: 0.02,
                  staggerDirection: -1,
                },
              },
            }}
            className="overflow-hidden"
          >
            {client.items.map((item) => (
              <motion.li
                key={item.label}
                variants={{
                  open: { y: 0, opacity: 1, filter: "blur(0px)" },
                  closed: { y: 10, opacity: 0, filter: "blur(6px)" },
                }}
                transition={springFast}
              >
                <a
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  className="group/sub mb-0.5 flex min-h-6 items-center justify-between rounded px-2 py-[3px] pl-7 text-[var(--color-fg-soft)] hover:bg-[var(--color-surface-strong)] hover:text-[var(--color-fg)]"
                >
                  <span className="flex w-full items-center justify-between gap-1">
                    <span className="truncate text-[12px] leading-4">
                      {item.label}
                    </span>
                    {item.isNew && (
                      <span className="rounded-[2px] bg-[var(--color-surface-strong)] px-1 py-[3px] text-[10px] leading-[10px] font-[350] text-[var(--color-fg-soft)] group-hover/sub:bg-[var(--color-base)]">
                        New
                      </span>
                    )}
                    {item.external && (
                      <ExternalIcon className="size-4 shrink-0" />
                    )}
                  </span>
                </a>
              </motion.li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </li>
  );
};

type CollapsibleSectionProps = {
  title: string;
  open: boolean;
  onToggle: () => void;
  children: React.ReactNode;
};

const CollapsibleSection = ({
  title,
  open,
  onToggle,
  children,
}: CollapsibleSectionProps) => {
  return (
    <div className="flex flex-col">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className={cn(
          "mb-0.5 flex min-h-6 w-full items-center justify-between rounded px-2 py-[3px] text-left text-[12px] leading-3 text-[var(--color-fg-soft)] hover:bg-[var(--color-surface-strong)]"
        )}
      >
        <span>{title}</span>
        <motion.span
          animate={{ rotate: open ? 90 : 0 }}
          transition={spring}
          aria-hidden
        >
          <ChevronIcon className="size-4 opacity-50" />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.ul
            key="content"
            initial="closed"
            animate="open"
            exit="closed"
            variants={{
              open: {
                height: "auto",
                transition: { ...springFast, staggerChildren: 0.04 },
              },
              closed: {
                height: 0,
                transition: {
                  ...springFast,
                  staggerChildren: 0.02,
                  staggerDirection: -1,
                },
              },
            }}
            className="overflow-hidden"
          >
            <motion.div
              variants={{
                open: { y: 0, opacity: 1, filter: "blur(0px)" },
                closed: { y: 10, opacity: 0, filter: "blur(6px)" },
              }}
              transition={springFast}
            >
              {children}
            </motion.div>
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
};

type ThemeSwitchProps = {
  layoutId: string;
};

const ThemeSwitch = ({ layoutId }: ThemeSwitchProps) => {
  const [theme, setTheme] = useState<"dark" | "light" | "system">("light");
  const options = [
    { id: "dark" as const, icon: MoonIcon, label: "Dark theme" },
    { id: "light" as const, icon: SunIcon, label: "Light theme" },
    { id: "system" as const, icon: SystemIcon, label: "System theme" },
  ];

  return (
    <div className="relative flex w-full gap-0.5 rounded-md bg-[var(--color-base)] p-0.5">
      {options.map(({ id, icon: Icon, label }) => (
        <button
          key={id}
          type="button"
          aria-label={label}
          onClick={() => setTheme(id)}
          className="relative flex h-6 w-full items-center justify-center rounded text-[var(--color-fg-soft)] hover:text-[var(--color-fg)]"
        >
          {theme === id && (
            <motion.span
              layoutId={layoutId}
              transition={spring}
              className="absolute inset-0 rounded bg-[var(--color-surface-strong)]"
              aria-hidden
            />
          )}
          <Icon className="relative z-10 size-4" />
        </button>
      ))}
    </div>
  );
};

type CollapsedSidebarHeaderProps = {
  onOpen: () => void;
  className?: string;
};

export const CollapsedSidebarHeader = ({
  onOpen,
  className,
}: CollapsedSidebarHeaderProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -10 }}
      transition={springFast}
      className={cn(
        "absolute top-2 left-2 z-10 flex h-8 w-[184px] items-center justify-between rounded-md bg-white pr-1 pl-3",
        className
      )}
    >
      <span className="text-[12px] leading-3 font-medium tracking-tight text-black">
        Tinloof
      </span>
      <div className="flex gap-1">
        <button
          type="button"
          aria-label="Search"
          className="flex size-6 items-center justify-center rounded text-neutral-500 hover:bg-neutral-100 hover:text-black"
        >
          <SearchIcon className="size-4" />
        </button>
        <button
          type="button"
          onClick={onOpen}
          aria-label="Open main navigation"
          className="flex size-6 items-center justify-center rounded text-neutral-500 hover:bg-neutral-100 hover:text-black"
        >
          <CloseIcon className="size-4" />
        </button>
      </div>
    </motion.div>
  );
};

type SectionKey = "internal" | "clients";

export type AnimatedSidebarNavProps = {
  collapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
  showHomeLink?: boolean;
  className?: string;
};

export const AnimatedSidebarNav = ({
  collapsed = false,
  onCollapsedChange,
  showHomeLink = true,
  className,
}: AnimatedSidebarNavProps) => {
  const layoutId = useId();
  const [openSections, setOpenSections] = useState<Record<SectionKey, boolean>>(
    { internal: false, clients: true }
  );
  const [openClient, setOpenClient] = useState<string | null>(null);
  const [openInternal, setOpenInternal] = useState<string | null>(null);

  const toggleSection = (section: SectionKey) =>
    setOpenSections((prev) => ({ ...prev, [section]: !prev[section] }));

  return (
    <motion.nav
      aria-label="Main navigation"
      initial={false}
      animate={{ width: collapsed ? 0 : 200 }}
      transition={spring}
      className={cn(
        "flex h-full shrink-0 justify-start overflow-hidden",
        className
      )}
      style={{
        backgroundColor: "var(--color-surface)",
        color: "var(--color-fg)",
      }}
    >
      <div className="flex h-full w-[200px] shrink-0 flex-col px-2 pt-2 pb-2">
        <div className="flex h-8 shrink-0 items-center justify-between">
          {showHomeLink ? (
            <Link
              href="/"
              className="flex h-6 items-center rounded px-2 text-[12px] leading-3 font-medium tracking-tight text-[var(--color-fg)]"
            >
              Tinloof
            </Link>
          ) : (
            <span className="flex h-6 items-center rounded px-2 text-[12px] leading-3 font-medium tracking-tight text-[var(--color-fg)]">
              Tinloof
            </span>
          )}
          <div className="flex gap-1">
            <button
              type="button"
              aria-label="Search"
              className="flex size-6 items-center justify-center rounded text-[var(--color-fg-soft)] hover:bg-[var(--color-surface-strong)] hover:text-[var(--color-fg)]"
            >
              <SearchIcon className="size-4" />
            </button>
            <button
              type="button"
              aria-label="Close main navigation"
              onClick={() => onCollapsedChange?.(true)}
              className="flex size-6 items-center justify-center rounded text-[var(--color-fg-soft)] hover:bg-[var(--color-surface-strong)] hover:text-[var(--color-fg)]"
            >
              <CloseIcon className="size-4" />
            </button>
          </div>
        </div>

        <ul className="mt-2 flex flex-col">
          {["Work", "Contact"].map((label) => (
            <li key={label}>
              <button
                type="button"
                className="mb-0.5 flex min-h-6 w-full items-center rounded px-2 py-[3px] text-left text-[12px] leading-3 text-[var(--color-fg-soft)] hover:bg-[var(--color-surface-strong)] hover:text-[var(--color-fg)]"
              >
                {label}
              </button>
            </li>
          ))}
        </ul>

        <div
          className="my-2 h-px w-full"
          style={{ background: "var(--color-border)" }}
        />

        <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto pr-1 [scrollbar-width:thin]">
          <CollapsibleSection
            title="Internal Projects"
            open={openSections.internal}
            onToggle={() => toggleSection("internal")}
          >
            {internalProjects.map((client) => (
              <ClientRow
                key={client.id}
                client={client}
                isOpen={openInternal === client.id}
                onToggle={() =>
                  setOpenInternal((prev) =>
                    prev === client.id ? null : client.id
                  )
                }
              />
            ))}
          </CollapsibleSection>

          <div className="flex flex-col gap-0.5">
            <p className="flex h-6 items-center px-2 text-[12px] leading-3 text-[var(--color-fg-soft)]">
              Clients
            </p>
            <ul>
              {clients.map((client) => (
                <ClientRow
                  key={client.id}
                  client={client}
                  isOpen={openClient === client.id}
                  onToggle={() =>
                    setOpenClient((prev) =>
                      prev === client.id ? null : client.id
                    )
                  }
                />
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-2">
          <ThemeSwitch layoutId={`theme-indicator-${layoutId}`} />
        </div>
      </div>
    </motion.nav>
  );
};

const themeStyle = {
  "--color-base": "#ffffff",
  "--color-surface": "#f0f0f0",
  "--color-surface-strong": "#e6e6e6",
  "--color-border": "#e0e0e0",
  "--color-fg": "#000000",
  "--color-fg-soft": "#666666",
} as React.CSSProperties;

const tabs = ["Featured", "Branding", "Design", "Engineering"] as const;

const tiles = [
  {
    label: "Enroute",
    sub: "Brand Identity",
    background:
      "radial-gradient(120% 80% at 30% 50%, rgba(255,255,255,0.06), transparent 60%), linear-gradient(135deg, #050505 0%, #1a1a1a 100%)",
    accent: "text-white",
    badge: "e",
  },
  {
    label: "Ramp",
    sub: "Zero-Downtime Migration from Webflow",
    background:
      "linear-gradient(160deg, #f7d4cf 0%, #fbeae5 35%, #ebd6d2 60%, #d6c0bb 100%)",
    accent: "text-neutral-700",
    badge: "📱",
  },
  {
    label: "Pritch",
    sub: "Brand Identity",
    background:
      "linear-gradient(160deg, #2a2622 0%, #4a3a30 50%, #6b5240 100%)",
    accent: "text-amber-100",
    badge: "📖",
  },
  {
    label: "ARC Prize",
    sub: "ARC Arcade",
    background:
      "conic-gradient(from 210deg at 50% 50%, #ef4444, #f59e0b, #10b981, #3b82f6, #8b5cf6, #ec4899, #ef4444)",
    accent: "text-white",
    badge: "◧",
  },
] as const;

const AnimatedSidebar = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]>("Featured");

  return (
    <div
      className="flex min-h-dvh w-full items-center justify-center p-6"
      style={{ background: "#fafafa", color: "#000" }}
    >
      <div className="flex w-full max-w-5xl flex-col items-center gap-6">
        <div
          className="relative flex h-[min(640px,calc(100dvh-9rem))] w-full overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-[0_30px_80px_-40px_rgba(0,0,0,0.45),0_6px_18px_-8px_rgba(0,0,0,0.18)] [contain:paint] [transform:translateZ(0)]"
          style={themeStyle}
        >
          <AnimatedSidebarNav
            collapsed={collapsed}
            onCollapsedChange={setCollapsed}
            showHomeLink={false}
            className="h-full"
          />

          <AnimatePresence>
            {collapsed && (
              <CollapsedSidebarHeader onOpen={() => setCollapsed(false)} />
            )}
          </AnimatePresence>

          <div className="flex min-w-0 flex-1 flex-col">
            <div className="flex h-10 shrink-0 items-center justify-between border-b border-neutral-200 px-4 text-[12px]">
              <span className="font-medium text-neutral-900">Work</span>
              <div className="flex items-center gap-1">
                {tabs.map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className="relative rounded px-2 py-1 text-neutral-600 hover:text-neutral-900"
                  >
                    {activeTab === tab && (
                      <motion.span
                        layoutId="sidebar-demo-tab"
                        transition={spring}
                        className="absolute inset-0 rounded bg-neutral-100"
                        aria-hidden
                      />
                    )}
                    <span className="relative z-10">{tab}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid min-h-0 flex-1 grid-cols-1 gap-px overflow-hidden bg-neutral-200 sm:grid-cols-2">
              {tiles.map((tile) => (
                <motion.div
                  key={tile.label}
                  whileHover={{ scale: 1.01 }}
                  transition={springFast}
                  className="group relative flex items-end overflow-hidden bg-white p-4"
                >
                  <div
                    className="absolute inset-0"
                    style={{ background: tile.background }}
                    aria-hidden
                  />
                  <span
                    className={cn(
                      "absolute top-3 right-3 flex size-6 items-center justify-center rounded-full bg-white/15 text-[12px] backdrop-blur-sm",
                      tile.accent
                    )}
                    aria-hidden
                  >
                    {tile.badge}
                  </span>
                  <div className="relative z-10 flex w-full items-baseline justify-between gap-3 text-[12px]">
                    <span className={cn("font-medium", tile.accent)}>
                      {tile.label}
                    </span>
                    <span className={cn("truncate opacity-80", tile.accent)}>
                      {tile.sub}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <div className="max-w-md space-y-1.5 text-center">
          <h1 className="text-[15px] leading-5 font-medium tracking-tight">
            Sidebar demo
          </h1>
          <p className="text-[13px] leading-5 text-neutral-600">
            Hover a client to reveal its logo, click to expand its projects with
            a staggered blur reveal. The close icon springs the sidebar shut.
          </p>
        </div>
      </div>
    </div>
  );
};

export { themeStyle as animatedSidebarThemeStyle };

export default AnimatedSidebar;
