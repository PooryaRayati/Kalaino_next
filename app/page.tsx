"use client";
import Head_component from "@/elements/header";
import Top_head from "@/elements/top_head";
import { useEffect, useRef, useState } from "react";
import Loader_page from "@/elements/LoadingPages";
import Logo from "@/elements/Logo";
import Link from "next/link";

export default function Home() {

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [Account_Main, setAccount_Main] = useState<string | null>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);

  useEffect(() => {
    setAccount_Main(localStorage.getItem("Account"));
  }, []);

  const handleScroll = (): void => {
    if (!scrollRef.current) return;
    const container = scrollRef.current;
    const children = Array.from(container.children) as HTMLElement[];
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

  const scrollToCard = (direction: "left" | "right"): void => {
    if (!scrollRef.current) return;
    const container = scrollRef.current;
    const firstCard = container.children[0] as HTMLElement | undefined;
    if (!firstCard) return;

    const cardWidth = firstCard.offsetWidth + 16;
    const scrollAmount = direction === "left" ? -cardWidth : cardWidth;

    container.scrollBy({ left: scrollAmount, behavior: "smooth" });
  };

  const scrollLeft = (): void => scrollToCard("left");
  const scrollRight = (): void => scrollToCard("right");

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

  const [isSmall, setIsSmall] = useState(false);
  useEffect(() => {
    function checkWidth() {
      setIsSmall(window.innerWidth < 640);
    }
    checkWidth(); // بار اول
    window.addEventListener("resize", checkWidth);

    return () => window.removeEventListener("resize", checkWidth);
  }, []);

  const inpRef = useRef<HTMLInputElement>(null)

  return (
    <div className="flex flex-col w-full">
      <Logo />
      <Loader_page />
      <Top_head Account={Account_Main ?? ""} ref={inpRef}/>
      <Head_component searchBox={()=>inpRef.current?.focus()} />
      <br />
      <br />

      <div className="relative px-2 z-1 w-full flex flex-col items-center gap-4 overflow-hidden">

        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="scrollbar-hide overflow-x-auto flex gap-4 snap-x snap-mandatory scroll-smooth w-full px-[15%] py-6 items-center"
        >
          {/* کارت ۱ */}
          <div className={`flex items-end shrink-0 w-[80%] md:w-[70%] h-100 rounded-xl snap-center transition-all duration-300 bg-[url('/images/Headsets.webp')] bg-cover bg-center ${activeIndex === 0 ? "opacity-100 scale-100 shadow-2xl z-10" : "opacity-40 scale-90 z-0"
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
      <br />
      <br />
      <br />
      <div className="flex relative items-center justify-center w-full h-70 bg-amber-200">
        <div className=" flex flex-col gap-5 w-[95%] h-50 rounded-2xl dark:bg-indigo-900 pt-15 px-5">
          <div className="flex items-center justify-between">
            {/* mobile text-sm  */}
            <Link className={`bg-gray-900 text-white py-4 rounded-2xl ${isSmall ? "text-md" : "text-2xl"} w-[23%]`} href={"/Products/Foods/4/Pizza"}>
              <button className={"w-full"}>Foods </button>
            </Link>
            <button className={`bg-gray-900 text-white py-4 rounded-2xl ${isSmall ? "text-md" : "text-2xl"} w-[23%]`}>Consoles</button>
            <button className={`bg-gray-900 text-white py-4 rounded-2xl ${isSmall ? "text-md" : "text-2xl"} w-[23%]`}>Mobiles</button>
            <button className={`bg-gray-900 text-white py-4 rounded-2xl ${isSmall ? "text-md" : "text-2xl"} w-[23%]`}>Game</button>
          </div>
          <div className="flex justify-between">
            <button className={`bg-gray-900 text-white py-4 rounded-2xl ${isSmall ? "text-md" : "text-2xl"} w-[23%]`}>Foods</button>
            <button className={`bg-gray-900 text-white py-4 rounded-2xl ${isSmall ? "text-md" : "text-2xl"} w-[23%]`}>Foods</button>
            <button className={`bg-gray-900 text-white py-4 rounded-2xl ${isSmall ? "text-md" : "text-2xl"} w-[23%]`}>Foods</button>
            <button className={`bg-gray-900 text-white py-4 rounded-2xl ${isSmall ? "text-md" : "text-2xl"} w-[23%]`}>Foods</button>
          </div>
        </div>
        <div className="bg-red-600 absolute top-[-30] text-white/90 p-3 text-2xl rounded-md">
          Recommended
          <div className=" absolute w-10 h-full bg-red-600 rotate-45 left-[-26] top-[10px] rounded-b-xl rounded-l-2xl rounded-full"></div>
          <div className=" absolute w-10 h-full bg-red-600 rotate-90 left-[-56] top-7 rounded-xl rounded-l-2xl "></div>

          <div className=" absolute w-10 h-full bg-red-600 rotate-315 right-[-26] top-[10px] rounded-b-xl rounded-l-full"></div>
          <div className=" absolute w-10 h-full bg-red-600 rotate-90 right-[-56] top-7 rounded-xl rounded-l-2xl "></div>
        </div>

      </div>
      <br /><br /><br /><br /><br /><br /><br /><br /><br />

    </div >
  );
}