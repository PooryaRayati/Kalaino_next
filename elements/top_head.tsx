"use client";
import Logo from "./Logo";
import "../app/globals.css";
import Link from "next/link";
import Card from "./Menu";
import { useState } from "react";

export default function Top_head({Account}:{Account:string}) {
    const [showStatus, setShowStatus] = useState(false)
    return (
        <div className=" required z-10 header flex fixed top-0 pr-10 w-full h-15 bg-white-400 items-center justify-between  shadow-gray-700 ">
            <div className="">
                <Logo />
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