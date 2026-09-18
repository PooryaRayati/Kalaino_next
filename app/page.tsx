"use client";
// import { useEffect, useState } from "react";
import Head_component from "@/elements/header";
import Top_head from "@/elements/top_head";
import { useEffect } from "react";

// 1em:16px
// 1rem:4px
export default function Home() {

  useEffect(()=>{
    const Language = localStorage.getItem("Language")
    if(!Language){
      localStorage.setItem("Language" , "English")
    }
  },[])
  return (
    <div className="flex relative flex-col">
      <div className="flex w-full justify-center">
        <Top_head/>
        <Head_component />
      </div>
    </div>
  );
}
