"use client"
import React from 'react';
import styled from 'styled-components';
import { useState, useEffect } from 'react';

const Loader_page = () => {
    const [Loading, setLoading] = useState(true);
    useEffect(() => {
        setTimeout(() => { setLoading(false) }, 2000)
    }, [])
    return (
        <div className={`flex ${Loading ? "" : "hidden"} fixed items-center justify-center z-50 h-full w-full bg-white/65 backdrop-blur-lg`}>
            <svg className=" pl-0" width="200" height="80" viewBox="0 0 322 200" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <linearGradient id="textGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#3EC5FF" />
                        <stop offset="40%" stopColor="#9B5CFF" />
                        <stop offset="80%" stopColor="#FF6A9E" />
                        <stop offset="100%" stopColor="#FFB347" />
                    </linearGradient>
                </defs>

                <text
                    x="240"
                    y="120"
                    textAnchor="middle"
                    fontFamily="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
                    fontSize="92"
                    fontWeight="700"
                    fill="url(#textGradient)"
                    letterSpacing="3"
                >
                    KALAin
                </text>
            </svg>
            <svg className=" text-blue-600" xmlns="http://www.w3.org/2000/svg" width="1.7em" height="1.7em" viewBox="0 0 24 24">
                <path fill="url(#textGradient)" stroke='url(#textGradient)' d="M12 2A10 10 0 1 0 22 12A10 10 0 0 0 12 2Zm0 18a8 8 0 1 1 8-8A8 8 0 0 1 12 20Z" opacity={0.5}></path>
                <path fill="currentColor" d="M20 12h2A10 10 0 0 0 12 2V4A8 8 0 0 1 20 12Z">
                    <animateTransform attributeName="transform" dur="1s" from="0 12 12" repeatCount="indefinite" to="360 12 12" type="rotate"></animateTransform>
                </path>
            </svg>
        </div>
    );
}

export default Loader_page;


