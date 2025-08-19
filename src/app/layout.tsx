import "./globals.css";
import React from "react";

export const metadata = {
  title: "LinkedIn Post Generator",
  description: "Générez un post LinkedIn à partir d'une image.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="min-h-screen">
        {children}
      </body>
    </html>
  );
}
