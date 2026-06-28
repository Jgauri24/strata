import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI B2B Prospecting Platform",
  description: "Smart spreadsheet for B2B sales enrichment and AI outreach",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div style={{ display: 'flex', height: '100vh', width: '100vw', overflow: 'hidden' }}>
          {/* We will add Sidebar here in Part 1 later */}
          <main style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
