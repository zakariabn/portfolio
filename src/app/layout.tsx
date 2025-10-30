import type { Metadata } from "next";
import { Great_Vibes, Outfit } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./providers/theme.provider";

export const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["200", "300", "400", "600"],
});

export const greatVibes = Great_Vibes({
  subsets: ["latin"],
  variable: "--font-great-vibes",
  weight: ["400"], // Great Vibes has only one weight
});

export const metadata: Metadata = {
  title: "Home | zakaria.portfolio",
  description: "This is portfolio website of Zakaria Bin Nizam",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en' suppressHydrationWarning>
      <body className={`${outfit.className} font-light antialiased`}>
        <ThemeProvider
          attribute='class'
          defaultTheme='system'
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
