import type { Metadata } from "next";
import localFont from "next/font/local";
import MainAuthor from "./components/MainAuthor";
import MainNav from "./components/MainNav";
import ThemeToggle from "./components/ThemeToggle";
import MainFooter from "./components/MainFooter";
import "./globals.scss";
import "./layout.scss";

const wdsc = localFont({
  src: "../public/fonts/WDXLLubrifontSC-Regular.ttf",
});

export const metadata: Metadata = {
  title: "Yuhao Blog",
  description: "Yuhao 的博客开张啦",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={wdsc.className}>
        <div className='main-layout'>
          <main className='main-content'>

            <section className='main-header'>
              <MainAuthor />
              <MainNav />
              <ThemeToggle></ThemeToggle>
            </section>

            <section className='main-children'>
              {children}
            </section>

            <section className='main-footer'>
              <MainFooter />
            </section>

            <section className='right-content'>
              <div className='right-header'>
                <MainAuthor />
              </div>
              <MainNav />
              <ThemeToggle></ThemeToggle>
              <div className='right-footer'>
                <MainFooter />
              </div>
            </section>
          </main >
        </div>
      </body>
    </html>
  );
}
