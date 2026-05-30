import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ToxiScan – Scan Slack/Teams for Toxic Communication Patterns",
  description: "AI-powered analysis of team chat for burnout, conflict, and toxic communication. Actionable insights for team leads and HR managers."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="cd349101-0091-465b-b7a4-310764d177a0"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  );
}
