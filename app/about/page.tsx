"use client"

import { useEffect, useState } from "react";
import Link from 'next/link';
import Links_m from "@/elements/Links_media";
import Web_tag from "@/elements/Web_tag";


const AboutPage = () => {
    const [mode, setMode] = useState("1")
    const [isSmall, setIsSmall] = useState(false);
    const [Size, setSize] = useState("2xl");



    useEffect(() => {
        setTimeout(() => {
            window.scrollBy({
                top: 500,
                behavior: "smooth"
            });
        }, 1000)
    }, [mode])


    useEffect(() => {
        function checkWidth() {
            setIsSmall(window.innerWidth < 769);
            window.innerWidth < 769 ? setSize("l") : setSize("2xl")
        }
        
        checkWidth(); // بار اول
        window.addEventListener("resize", checkWidth);
        
        
        return () => window.removeEventListener("resize", checkWidth);
    }, []);




    return (
        <div className="w-full relative">
            <div className="flex required justify-center relative required bg-[url('/images/header_bg.webp')] bg-cover bg-center w-full h-130 bg-amber-50">
                <div className="flex fixed pt-0.5 mt-8 bg-gray-950 w-60 h-10 rounded-lg items-center justify-around  animate-navbar">
                    <Link href={"/"}>
                        <button className="text-amber-50 px-3 hover:bg-amber-100 hover:text-gray-700 transition p-0.5 rounded-md">
                            <svg xmlns="http://www.w3.org/2000/svg" width="25px" height="25px" viewBox="0 0 24 24">
                                <path fill="currentColor" d="M20 10a1 1 0 1 0-2 0zM6 10a1 1 0 0 0-2 0zm14.293 2.707a1 1 0 0 0 1.414-1.414zM12 3l.707-.707a1 1 0 0 0-1.414 0zm-9.707 8.293a1 1 0 1 0 1.414 1.414zM7 22h10v-2H7zm13-3v-9h-2v9zM6 19v-9H4v9zm15.707-7.707l-9-9l-1.414 1.414l9 9zm-10.414-9l-9 9l1.414 1.414l9-9zM17 22a3 3 0 0 0 3-3h-2a1 1 0 0 1-1 1zM7 20a1 1 0 0 1-1-1H4a3 3 0 0 0 3 3z"></path>
                            </svg>
                        </button>
                    </Link>
                    <button className="text-amber-50 px-3 hover:bg-amber-100 hover:text-gray-700 transition p-0.5 rounded-md">
                        <svg xmlns="http://www.w3.org/2000/svg" width="25px" height="25px" viewBox="0 0 24 24">
                            <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4h6v6H4zm10 0h6v6h-6zM4 14h6v6H4zm10 3a3 3 0 1 0 6 0a3 3 0 1 0-6 0"></path>
                        </svg>
                    </button>
                    <button className="text-amber-50 px-3 hover:bg-amber-100 hover:text-gray-700 transition p-0.5 rounded-md">
                        <svg xmlns="http://www.w3.org/2000/svg" width="25px" height="25px" viewBox="0 0 24 24">
                            <g fill="none" stroke="currentColor" strokeWidth={1.5}>
                                <path strokeLinecap="round" d="M3.864 16.455c.546 2.183.819 3.274 1.632 3.91C6.31 21 7.435 21 9.685 21h4.63c2.25 0 3.375 0 4.19-.635c.813-.636 1.086-1.727 1.631-3.91c.858-3.432 1.287-5.147.387-6.301C19.622 9 17.853 9 14.316 9H9.685c-3.538 0-5.306 0-6.207 1.154c-.529.677-.6 1.548-.394 2.846"></path>
                                <path d="m19.5 9.5l-.71-2.605c-.274-1.005-.411-1.507-.692-1.886A2.5 2.5 0 0 0 17 4.172C16.56 4 16.04 4 15 4M4.5 9.5l.71-2.605c.274-1.005.411-1.507.692-1.886A2.5 2.5 0 0 1 7 4.172C7.44 4 7.96 4 9 4"></path>
                                <path d="M9 4a1 1 0 0 1 1-1h4a1 1 0 1 1 0 2h-4a1 1 0 0 1-1-1Z"></path>
                            </g>
                        </svg>
                    </button>
                    <Link href={"/Login"}>
                        <button className="text-amber-50 px-3 hover:bg-amber-100 hover:text-gray-700 transition p-0.5 rounded-md">
                            <svg xmlns="http://www.w3.org/2000/svg" width="25px" height="25px" viewBox="0 0 24 24">
                                <path fill="currentColor" fillRule="evenodd" d="M12 1.25a4.75 4.75 0 1 0 0 9.5a4.75 4.75 0 0 0 0-9.5M8.75 6a3.25 3.25 0 1 1 6.5 0a3.25 3.25 0 0 1-6.5 0M12 12.25c-2.313 0-4.445.526-6.024 1.414C4.42 14.54 3.25 15.866 3.25 17.5v.102c-.001 1.162-.002 2.62 1.277 3.662c.629.512 1.51.877 2.7 1.117c1.192.242 2.747.369 4.773.369s3.58-.127 4.774-.369c1.19-.24 2.07-.605 2.7-1.117c1.279-1.042 1.277-2.5 1.276-3.662V17.5c0-1.634-1.17-2.96-2.725-3.836c-1.58-.888-3.711-1.414-6.025-1.414M4.75 17.5c0-.851.622-1.775 1.961-2.528c1.316-.74 3.184-1.222 5.29-1.222c2.104 0 3.972.482 5.288 1.222c1.34.753 1.961 1.677 1.961 2.528c0 1.308-.04 2.044-.724 2.6c-.37.302-.99.597-2.05.811c-1.057.214-2.502.339-4.476.339s-3.42-.125-4.476-.339c-1.06-.214-1.68-.509-2.05-.81c-.684-.557-.724-1.293-.724-2.601" clipRule="evenodd"></path>
                            </svg>
                        </button>
                    </Link>
                </div>
            </div>
            <div className="flex w-full h-15 bg-green-800 items-center justify-around">
                <button className={`flex w-35 justify-center text-amber-50 text-${Size} font-[LXGW] border-b-amber-400 ${mode == "1" ? "border-b-2" : ""}`} onClick={() => setMode("1")}>About web</button>
                <button className={`flex w-35 justify-center text-amber-50 text-${Size} font-[LXGW]  border-b-amber-400 ${mode == "2" ? "border-b-2" : ""}`} onClick={() => setMode("2")}>Contact us</button>
                <button className={`flex w-35 justify-center text-amber-50 text-${Size} font-[LXGW] border-b-amber-400 ${mode == "3" ? "border-b-2" : ""}`} onClick={() => setMode("3")}>Developer</button>
                <button className={`flex w-35 justify-center text-amber-50 text-${Size} font-[LXGW] border-b-amber-400 ${mode == "4" ? "border-b-2" : ""}`} onClick={() => setMode("4")}>Rules</button>
            </div>

            <div className={`flex ${isSmall ? "flex-col" : ""} items-center justify-between pt-20 px-10 text-l font-[LXGW] ${mode == "1" ? "" : "hidden"}`}>
                <div className={`${isSmall ? "w-full" : "w-1/2"} `}>
                    <b>About KALAino</b>
                    <br />
                    <br />
                    KALAino is an online store dedicated to bringing you the latest and most reliable digital gadgets. We focus on quality, authenticity, and a smooth shopping experience. From smart devices to essential tech accessories, our mission is to make modern technology accessible, affordable, and enjoyable for everyone.
                    At KALAino, we believe in fast delivery, trusted products, and customer-first service — so you can shop with confidence every time.
                </div>
                <div className={`${isSmall ? "hidden" : "w-1/4"} `}>
                    <Links_m instagram="" twiter="" Github="" whatsapp="" />
                </div>
            </div>
            <div className={`flex ${isSmall ? "flex-col" : ""} pt-20 px-10 text-l font-[LXGW] ${mode == "2" ? "" : "hidden"}`}>
                <div className={`${isSmall ? "w-full" : "w-1/2"}`}>
                    <b>Contact Us</b>
                    <br />
                    <br />
                    If you have any questions, feedback, or support requests, feel free to reach out. Our team will get back to you as soon as possible.
                    <br />
                    <p className="text-blue-700"><b >Email:</b> Poorya765@gmail.com</p>
                    <p className="text-green-700"><b >Phone:</b> +98-990-177-6367</p>
                </div>
            </div>
            <div className={`flex ${isSmall ? "flex-col" : ""} items-center justify-between pt-20 px-10 text-l font-[LXGW] ${mode == "3" ? "" : "hidden"}`}>
                <div className={`${isSmall ? "w-full" : "w-1/2"}`}>
                    <b>Developers informaiton</b>
                    <br />
                    <br />
                    Poorya is a dedicated front‑end developer with strong experience in <b>Next.js</b>, <b>React</b>, and <b>Tailwind CSS</b>. He focuses on building fast, clean, and modern user interfaces with practical, efficient code.
                    He enjoys solving real‑world problems, optimizing UI behavior, and creating smooth user experiences.
                    For collaboration or project inquiries, feel free to reach out anytime.
                </div>
                <div className={`${isSmall ? "hidden" : "w-1/4"} `}>
                    <Links_m instagram="" twiter="" Github="" whatsapp="" />
                </div>
            </div>
            <div className={`flex ${isSmall ? "flex-col" : ""} pt-20 px-10 text-l font-[LXGW] ${mode == "4" ? "" : "hidden"}`}>
                <div className={`${isSmall ? "w-full" : "w-1/2"}`}>
                    <b>Website Terms & Rules</b>
                    <br />
                    <br />
                    By using this website, you agree to follow all guidelines listed below.
                    <br />
                    <b className="text-mist-700">•</b>  Continued use of the website means you accept all current terms.
                    <br />
                    <b className="text-mist-700">•</b>  Any misuse, harmful activity, or violation of privacy is strictly prohibited.
                    <br />
                    <b className="text-mist-700">•</b> Users must provide accurate information when contacting or submitting forms.
                    <br />
                    <b className="text-mist-700">•</b>  We may update these rules at any time to improve security and user experience.
                    <br />
                    <b className="text-mist-700">•</b>  Content on this site is for personal use only and may not be copied or redistributed.
                </div>
            </div>
            <br /><br /><br /><br /><br />
            <Web_tag />
        </div>
    )
};

export default AboutPage;




