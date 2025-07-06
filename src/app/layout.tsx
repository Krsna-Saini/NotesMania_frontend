import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import DashboardWrapper from "./dashboardWrapper";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});
const inter = Inter({ subsets: ["latin"] });
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Notes Mania",
  description: "Study Platform with AI-Integration",
  metadataBase: new URL("https://notesmania.vercel.app"), // ⬅️ Use your deployed URL
  openGraph: {
    images: [
      {
        url: "/notesmania-logo.png", // relative path will now resolve properly
        width: 1200,
        height: 630,
        alt: "Notes Mania Preview",
      },
    ],
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${inter.className} ${geistMono.variable} antialiased relative `}
      >
        
          <DashboardWrapper>
            {children}
          </DashboardWrapper>
       
      </body>
    </html>
  );
}
