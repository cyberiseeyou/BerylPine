import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "@/components/sidebar/Sidebar";
import ThemeToggle from "@/components/theme/ThemeToggle";
import { UiProvider } from "@/context/uiContext";

export const metadata: Metadata = {
  title: "Beryl Pineapple",
  description: "Next-gen Pentesting UI for Beryl-AX",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/icon?family=Material+Icons" rel="stylesheet" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0" />
      </head>
      <body className="antialiased">
        <UiProvider>
          <div className="layout">
            <Sidebar />
            <div className="flex-1 flex flex-col min-h-screen">
              <header className="header">
                <ThemeToggle />
              </header>
              <main className="content">
                {children}
              </main>
            </div>
          </div>
        </UiProvider>
      </body>
    </html>
  );
}
