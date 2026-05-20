import type React from "react";

export const ConnectMethods = ["mcp", "cli", "skill"] as const;
export type ConnectMethod = (typeof ConnectMethods)[number];

export const ConnectAgents = [
  "claude",
  "cursor",
  "windsurf",
  "replit",
] as const;
export type ConnectAgent = (typeof ConnectAgents)[number];

export const JobStatuses = [
  "idle",
  "queued",
  "running",
  "completed",
  "failed",
] as const;
export type JobStatus = (typeof JobStatuses)[number];

export type IconProps = {
  className?: string;
  style?: React.CSSProperties;
};
export type IconComponent = (props: IconProps) => React.ReactElement;

export type AgentMeta = {
  id: ConnectAgent;
  name: string;
  icon: IconComponent;
  accent: string;
};

export type MethodMeta = {
  id: ConnectMethod;
  label: string;
  icon: IconComponent;
  subtitle: string;
  bestFor: string;
};

export type ModelMeta = {
  id: string;
  name: string;
  kind: "image" | "video";
  resultSrc: string;
  resultKind: "image" | "video";
  estimateSeconds: number;
};

export type MockJob = {
  id: string;
  status: JobStatus;
  modelId: string;
  prompt: string;
  progress: number;
  logs: { ts: number; line: string }[];
  resultSrc?: string;
  resultKind?: "image" | "video";
  startedAt: number;
};
