import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cloud Outage Contingency Planner",
  description: "Multi-cloud failover plan generator for outages. Automated contingency plans for DevOps teams when major cloud providers go down."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="463fffee-386d-4715-b1a9-641fe3b073e3"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
