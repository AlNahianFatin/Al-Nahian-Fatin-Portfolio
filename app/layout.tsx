import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import type { Metadata } from "next";
import { Header } from "../components/Header";
import Providers from "../components/Providers";
import { ViewTracker } from "../components/ViewTracker";
import { getPortfolio } from "../services/getPortfolio";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display" });
const body = Instrument_Sans({ subsets: ["latin"], variable: "--font-body" });

export async function generateMetadata(): Promise<Metadata> {
  const { settings, profile } = await getPortfolio();
  const name = profile?.name || process.env.NEXT_PUBLIC_USER_NAME || "Portfolio";
  return {
    title: settings.portfolioMetadataTitle || `${name} | Full-Stack Developer`,
    description: settings.portfolioMetadataDescription || `Personal portfolio of ${name}.`,
    icons: { icon: "/PortfolioLogo.svg" },
  };
}

// Applies the saved theme before first paint, so there is no colour flash.
const themeScript = `try{var t=localStorage.getItem("theme");if(t)document.documentElement.dataset.theme=t}catch(e){}`;

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const data = await getPortfolio();
  const links = [
    ["About", "about", true],
    ["Projects", "projects", data.projects.length],
    ["Skills", "skills", data.skills.length],
    ["Journey", "journey", data.experience.length + data.education.length],
    ["Publications", "publications", data.publications.length],
    ["Contact", "contact", true],
  ].filter((l) => l[2]).map((l) => [String(l[0]), String(l[1])]);

  return (
    <html lang="en" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <Header name={data.profile?.name || "Portfolio"} links={links} audioUrl={data.settings.ambientAudioUrl} />
        <ViewTracker />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
