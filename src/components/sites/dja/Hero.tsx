"use client";

import { Carousel } from "./Carousel";
import { ASSETS, headerBackground } from "./data";

type HeroProps = {
  isHome?: boolean;
  title?: string;
  pathname: string;
};

const HERO_SLIDES = [
  [`${ASSETS}/img/cover1.jpg`, `${ASSETS}/img/cover2.jpg`, `${ASSETS}/img/cover3.jpg`],
  [`${ASSETS}/img/cover4.jpg`, `${ASSETS}/img/cover3.jpg`, `${ASSETS}/img/cover2.jpg`],
  [`${ASSETS}/img/cover3.jpg`, `${ASSETS}/img/cover2.jpg`, `${ASSETS}/img/cover1.jpg`],
];

export function Hero({ isHome, title, pathname }: HeroProps) {
  const bgUrl = headerBackground(pathname);

  return (
    <div
      className={isHome ? "journalInfoCol indexJournalPage" : "journalInfoCol"}
      style={{
        backgroundImage: `url(${bgUrl})`,
        backgroundPosition: "center center",
        backgroundSize: "cover",
      }}
    >
      {isHome ? (
        <>
          <h1>
            OpenJournalSystems.com <span>Theme &amp; Template Design</span> <br />
            <small>Providing top quality OJS theme design, and web development since 2013.</small>
          </h1>
          <div className="sliderWrp">
            <Carousel
              id="sliderInner"
              hiddenIndicators
              slides={HERO_SLIDES.map((covers, idx) => (
                <span key={idx}>
                  {covers.map((src, i) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img key={i} src={src} alt="" />
                  ))}
                </span>
              ))}
            />
          </div>
        </>
      ) : (
        <h1>{title}</h1>
      )}

      <div className="maskHd">
        <svg
          width="2700px"
          height="64px"
          className="svgmask"
          viewBox="0 0 2700 64"
          version="1.1"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <filter
              x="-50%"
              y="-50%"
              width="200%"
              height="200%"
              filterUnits="objectBoundingBox"
              id="filter-mask5"
            >
              <feOffset dx="0" dy="2" in="SourceAlpha" result="shadowOffsetInner1" />
              <feGaussianBlur stdDeviation="1.5" in="shadowOffsetInner1" result="shadowBlurInner1" />
              <feComposite
                in="shadowBlurInner1"
                in2="SourceAlpha"
                operator="arithmetic"
                k2="-1"
                k3="1"
                result="shadowInnerInner1"
              />
              <feColorMatrix
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.45 0"
                in="shadowInnerInner1"
                type="matrix"
                result="shadowMatrixInner1"
              />
              <feMerge>
                <feMergeNode in="SourceGraphic" />
                <feMergeNode in="shadowMatrixInner1" />
              </feMerge>
            </filter>
          </defs>
          <path
            d="M1892,0 L2119,44.993 L2701,45 L2701.133,63.993 L-0.16,63.993 L1.73847048e-12,45 L909,44.993 L1892,0 Z"
            className="bmask-bgfill"
            fill="#f5f5f5"
            filter="url(#filter-mask5)"
            style={{ fill: "#34495e" }}
          />
          <path
            d="M2216,44.993 L2093,55 L1882,6 L995,62 L966,42 L1892,0 L2118,44.993 L2216,44.993 L2216,44.993 Z"
            fill="#cd2122"
            className="bmask-customfill"
            filter="url(#filter-mask5)"
          />
        </svg>
      </div>
    </div>
  );
}
