import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cray - Full-Stack Engineer",
  description: "A freelance full-stack engineer based in Wrocław, Poland. Specializing in developing applications using React ecosystem.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
