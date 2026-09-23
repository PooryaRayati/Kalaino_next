"use client";
import Head_component from "@/elements/header";
import Top_head from "@/elements/top_head";
import { useEffect, useRef, useState } from "react";
import Loader_page from "@/elements/LoadingPages";

export default function Home() {

  const scrollRef = useRef(null);
  const [Account_Main, setAccount_Main] = useState(localStorage.getItem("Account"))
  const [activeIndex, setActiveIndex] = useState(0);


  const handleScroll = () => {
    if (!scrollRef.current) return;
    const container = scrollRef.current;
    const children = Array.from(container.children);
    const containerCenter = container.scrollLeft + container.clientWidth / 2;

    let closestIndex = 0;
    let minDistance = Infinity;

    children.forEach((child, index) => {
      const childCenter = child.offsetLeft + child.offsetWidth / 2;
      const distance = Math.abs(containerCenter - childCenter);
      if (distance < minDistance) {
        minDistance = distance;
        closestIndex = index;
      }
    });

    setActiveIndex(closestIndex);
  };

  const scrollToCard = (direction) => {
    if (!scrollRef.current) return;
    const container = scrollRef.current;
    const firstCard = container.children[0];
    if (!firstCard) return;


    const cardWidth = firstCard.offsetWidth + 16;
    const scrollAmount = direction === "left" ? -cardWidth : cardWidth;

    container.scrollBy({ left: scrollAmount, behavior: "smooth" });
  };

  const scrollLeft = () => scrollToCard("left");
  const scrollRight = () => scrollToCard("right");

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ left: 0 });
      handleScroll();
    }
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      const el = scrollRef.current;
      if (!el) return;

      const isAtEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 20;

      if (isAtEnd) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        scrollToCard("right");
      }
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const Account = localStorage.getItem("Account");
    const Language = localStorage.getItem("Language");
    if (!Language) {
      localStorage.setItem("Language", "English");
    }
    if (!Account) {
      localStorage.setItem("Account", "Guest");
      setAccount_Main("Guest");
    } else {
      setAccount_Main(Account);
    }
  }, []);

  return (
    <div className="flex flex-col w-full">
      <Loader_page/>
      <Top_head Account={Account_Main ?? ""} />
      <Head_component />
      <br />
      <br />
      <br />

      <div className="relative px-2 z-1 w-full flex flex-col items-center gap-4 overflow-hidden">

        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="scrollbar-hide overflow-x-auto flex gap-4 snap-x snap-mandatory scroll-smooth w-full px-[15%] py-6 items-center"
        >
          {/* کارت ۱ */}
          <div className={`flex items-end shrink-0 w-[80%] md:w-[70%] h-100 rounded-xl snap-center transition-all duration-300 bg-[url('/images/Headsets.webp')] bg-cover bg-center ${
            activeIndex === 0 ? "opacity-100 scale-100 shadow-2xl z-10" : "opacity-40 scale-90 z-0"
          }`}>
          <div className="rounded-b-xl py-4 px-8 w-full bg-gray-700/60 font-[LXGW]">
            <span className="text-amber-50 text-2xl">Headsets Category</span>
          </div>
        </div>

        {/* کارت ۲ */}
        <div className={`flex items-end shrink-0 w-[80%] md:w-[70%] h-100 rounded-xl snap-center transition-all duration-300 bg-[url('/images/Laptops.webp')] bg-cover bg-center ${activeIndex === 1 ? "opacity-100 scale-100 shadow-2xl z-10" : "opacity-40 scale-90 z-0"
          }`}>
            <div className="rounded-b-xl py-4 px-8 w-full bg-gray-700/60 font-[LXGW]">
              <span className="text-amber-50 text-2xl">Laptops Category</span>
            </div>
          </div>

          {/* کارت ۳ */}
          <div className={`flex items-end shrink-0 w-[80%] md:w-[70%] h-100 rounded-xl snap-center transition-all duration-300 bg-[url('/images/Watchs.webp')] bg-cover bg-center ${activeIndex === 2 ? "opacity-100 scale-100 shadow-2xl z-10" : "opacity-40 scale-90 z-0"
          }`}>
            <div className="rounded-b-xl py-4 px-8 w-full bg-gray-700/60 font-[LXGW]">
              <span className="text-amber-50 text-2xl">Watchs Category</span>
            </div>
          </div>

          {/* کارت ۴ */}
          <div className={`flex items-end shrink-0 w-[80%] md:w-[70%] h-100 rounded-xl snap-center transition-all duration-300 bg-[url('/images/TV.webp')] bg-cover bg-center ${activeIndex === 3 ? "opacity-100 scale-100 shadow-2xl z-10" : "opacity-40 scale-90 z-0"
          }`}>
            <div className="rounded-b-xl py-4 px-8 w-full bg-gray-700/60 font-[LXGW]">
              <span className="text-amber-50 text-2xl">TV Category</span>
            </div>
          </div>

          {/* کارت ۵ */}
          <div className={`flex items-end shrink-0 w-[80%] md:w-[70%] h-100 rounded-xl snap-center transition-all duration-300 bg-[url('/images/Consoles.webp')] bg-cover bg-center ${activeIndex === 4 ? "opacity-100 scale-100 shadow-2xl z-10" : "opacity-40 scale-90 z-0"
          }`}>
            <div className="rounded-b-xl py-4 px-8 w-full bg-gray-700/60 font-[LXGW]">
              <span className="text-amber-50 text-2xl">Consoles Category</span>
            </div>
          </div>

          {/* کارت ۶ */}
          <div className={`flex items-end shrink-0 w-[80%] md:w-[70%] h-100 rounded-xl snap-center transition-all duration-300 bg-[url('/images/Perfume.webp')] bg-cover bg-center ${activeIndex === 5 ? "opacity-100 scale-100 shadow-2xl z-10" : "opacity-40 scale-90 z-0"
          }`}>
          <div className="rounded-b-xl py-4 px-8 w-full bg-gray-700/60 font-[LXGW]">
            <span className="text-amber-50 text-2xl">Perfumes Category</span>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-0 flex gap-4 w-full justify-between px-3 items-center">
        <button onClick={scrollLeft}
          className="pointer-events-auto flex justify-center items-center bg-black/40 text-white px-2 py-10 rounded-full z-4"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="1.2em" height="1.2em" viewBox="0 0 24 24">
            <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m15 4l-8 8l8 8"></path>
          </svg>
        </button>

        <button
          onClick={scrollRight}
          className="pointer-events-auto z-4 flex justify-center items-center bg-black/40 text-white px-2 py-10 rounded-full"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="1.2em" height="1.2em" viewBox="0 0 24 24">
            <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m8 4l8 8l-8 8"></path>
          </svg>
        </button>
      </div>

    </div>

    </div >
  );
}