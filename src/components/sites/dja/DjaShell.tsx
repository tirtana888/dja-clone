"use client";

import { useEffect, type ReactNode } from "react";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { Sidebar } from "./Sidebar";

type DjaShellProps = {
  isHome?: boolean;
  heroTitle?: string;
  pathname: string;
  bodyClass: string;
  children: ReactNode;
};

export function DjaShell({ isHome, heroTitle, pathname, bodyClass, children }: DjaShellProps) {
  useEffect(() => {
    document.body.className = bodyClass;
  }, [bodyClass]);

  return (
    <div className="pkp_structure_page">
      <Header />
      <Hero isHome={isHome} title={heroTitle} pathname={pathname} />
      <div className="pkp_structure_content container" id="mainContainer">
        {isHome ? (
          <div className="bgTop">
            <div />
          </div>
        ) : null}
        <main className="pkp_structure_main col-md-9" role="main">
          {children}
        </main>
        <Sidebar />
      </div>
      <Footer />
    </div>
  );
}
