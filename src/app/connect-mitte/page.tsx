import type { Metadata } from "next";

import { ConnectMitte } from "@/components/connect-mitte";

export const metadata: Metadata = {
  title: "Connect Mitte",
  description:
    "Connect Mitte to Claude, Cursor, Windsurf and Replit via MCP, CLI or Skills.",
};

const ConnectMittePage = () => {
  return <ConnectMitte />;
};

export default ConnectMittePage;
