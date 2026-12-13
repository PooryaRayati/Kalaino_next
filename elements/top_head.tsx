"use client";
import Logo from "./Logo";
import "../app/globals.css";
import Link from "next/link";
import Card from "./Menu";
import { RefObject, useState } from "react";

export default function Top_head({ Account , ref }: { Account: string , ref: React.Ref<HTMLInputElement | null>}) {
    const [showStatus, setShowStatus] = useState(false)
    return (
        <div className=" required z-10 header flex fixed top-0 pr-10 w-full h-15 bg-white/70 items-center justify-between  shadow-gray-700 rounded-b-2xl dark:text-white dark:bg-gray-900/70 ">
            <div className="">
                <Logo />
            </div>
            <div className="flex relative w-full justify-start items-center gap-5">
                <button className="flex items-center gap-1 rounded-md p-1.5 bg-blue-400 text-white">
                    <svg xmlns="http://www.w3.org/2000/svg" width="1.3em" height="1.3em" viewBox="0 0 24 24">
                        <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 17h8M5 12h14m-8-5h8"></path>
                    </svg>
                    Categories
                </button>
                <div className="SearchBox relative flex items-center w-[50%]" >
                    <input ref={ref} type="text" className="peer gap-1 w-full rounded-md p-1.5 pr-10 border-1 border-gray-700/50" />
                    <label htmlFor={"search"} className="search_btn absolute flex right-[3px] rounded-r-md p-1.5 text-gray-500">
                        <svg xmlns="http://www.w3.org/2000/svg" width="1.3em" height="1.3em" viewBox="0 0 24 24">
                            <path fill="currentColor" d="M9 16c1.763 0 3.37-.66 4.603-1.739l1.337 2.8s.275.224.653.596c.387.363.896.854 1.384 1.367l1.358 1.392l.604.646l2.121-2.121l-.646-.604l-1.392-1.358a35 35 0 0 1-1.367-1.384c-.372-.378-.596-.653-.596-.653l-2.8-1.337A6.97 6.97 0 0 0 16 9c0-3.859-3.141-7-7-7S2 5.141 2 9s3.141 7 7 7"></path>
                        </svg>
                    </label>
                </div>
                <button className=" flex items-center text-black/80 gap-1 ml-3">
                    <svg className="text-black/60" xmlns="http://www.w3.org/2000/svg" width="1.4em" height="1.4em" viewBox="0 0 24 24">
                        <path fill="currentColor" d="M21 4H6.17l-.18-1.15C5.91 2.36 5.49 2 5 2H2v2h2.14l1.87 12.15c.08.49.5.85.99.85h12v-2H7.86l-.31-2H19c.45 0 .84-.3.96-.73l2-7a.99.99 0 0 0-.16-.88c-.19-.25-.49-.4-.8-.4ZM8 18a2 2 0 1 0 0 4a2 2 0 1 0 0-4m9 0a2 2 0 1 0 0 4a2 2 0 1 0 0-4"></path>
                    </svg>
                    Cart
                </button>
                <button className=" flex items-center text-black/80 gap-1 ml-7 mr-6">
                    <svg className="text-black/60 stroke-black/60" xmlns="http://www.w3.org/2000/svg" width="1.4em" height="1.4em" viewBox="0 0 48 48">
                        <path fill="currentColor" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M15 8C8.925 8 4 12.925 4 19c0 11 13 21 20 23.326C31 40 44 30 44 19c0-6.075-4.925-11-11-11c-3.72 0-7.01 1.847-9 4.674A10.99 10.99 0 0 0 15 8"></path>
                    </svg>
                    Favorite
                </button>
            </div>
            <div className="flex">
                <button onClick={() => setShowStatus(true)} className=" flex border-gray-600 p-1.5 opacity-70 rounded-lg">
                    <svg className="menu_but" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
                        <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="m2.75 12.25h10.5m-10.5-4h10.5m-10.5-4h10.5"></path>
                    </svg>
                </button>
            </div>
            <Card width="20%" Account={Account} show={showStatus} Close={() => setShowStatus(false)} />
        </div>
    )
}