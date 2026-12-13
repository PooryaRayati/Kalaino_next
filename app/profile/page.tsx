"use client"

import { useEffect, useState } from "react";
import Card from "@/elements/VisaCard";
import Loader_page from "@/elements/LoadingPages"
import Form from "@/elements/SubmitCredit";




const Profile = () => {
    const [isSmall, setIsSmall] = useState(false);
    const [Show, setShow] = useState(false);



    useEffect(() => {
        function checkWidth() {
            setIsSmall(window.innerWidth < 769);
        }

        checkWidth();
        window.addEventListener("resize", checkWidth);


        return () => window.removeEventListener("resize", checkWidth);
    }, []);

    return (
        <div className="profil_bg w-full h-100 ">
            <Loader_page />
            <div className={`fixed flex-col ${Show ? "" : "hidden"} flex items-center justify-center w-full h-full z-20 bg-white `}>
                <Form text="Sumbit" />
            </div>
            <div className="flex relative w-full items-center justify-between py-4 px-6">
                <button className=" icons rounded-3xl p-1 text-amber-50">
                    <svg className="" xmlns="http://www.w3.org/2000/svg" width="1.5em" height="1.5em" viewBox="0 0 24 24">
                        <path fill="currentColor" fillRule="evenodd" d="M13 3a1 1 0 1 0-2 0v.75h-.557A4.214 4.214 0 0 0 6.237 7.7l-.221 3.534a7.4 7.4 0 0 1-1.308 3.754a1.617 1.617 0 0 0 1.135 2.529l3.407.408V19a2.75 2.75 0 1 0 5.5 0v-1.075l3.407-.409a1.617 1.617 0 0 0 1.135-2.528a7.4 7.4 0 0 1-1.308-3.754l-.221-3.533a4.214 4.214 0 0 0-4.206-3.951H13zm-2.557 2.25a2.714 2.714 0 0 0-2.709 2.544l-.22 3.534a8.9 8.9 0 0 1-1.574 4.516a.117.117 0 0 0 .082.183l3.737.449c1.489.178 2.993.178 4.482 0l3.737-.449a.117.117 0 0 0 .082-.183a8.9 8.9 0 0 1-1.573-4.516l-.221-3.534a2.714 2.714 0 0 0-2.709-2.544zm1.557 15c-.69 0-1.25-.56-1.25-1.25v-.75h2.5V19c0 .69-.56 1.25-1.25 1.25" clipRule="evenodd"></path>
                    </svg>
                </button>
                <button className=" icons rounded-3xl border-2 border-green-400 text-amber-50/80 py-0.5 px-2 text-sm">
                    Get Rewards
                </button>
            </div>
            <br />
            <br />
            <div className="flex flex-col items-start px-6 text-amber-50/90 font-[NSJ]">
                <span className="text-3xl">Available</span>
                <div className="flex items-center gap-2">
                    <span className=" text-4xl ">$00.00</span>
                    <svg xmlns="http://www.w3.org/2000/svg" width="1.3em" height="1.3em" viewBox="0 0 24 24">
                        <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m8 4l8 8l-8 8"></path>
                    </svg>
                </div>
                <br />
                <div className="flex items-center gap-2 text-green-500/90 text-sm">
                    <p>$5.00 discount on first purchase</p>
                    <svg className="mt-1" xmlns="http://www.w3.org/2000/svg" width=".8em" height=".8em" viewBox="0 0 24 24">
                        <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m8 4l8 8l-8 8"></path>
                    </svg>
                </div>
            </div>
            <div className="flex justify-center">
                <div className={`box flex flex-col justify-between py-2 px-4 ${isSmall ? "w-[90%] h-35 mt-25" : "w-[60%] h-50 mt-17"} bg-white rounded-2xl`}>
                    <div className="text-black/80 text-sm font-[sans] font-bold">Savings</div>
                    <br />
                    <div className="flex items-center justify-between">
                        <div className=" text-2xl font-[NUM] text-gray-900">
                            $0.00
                            <div className="text-sm text-black/60 font-bold font-[NUM]">0.0% Discount</div>
                        </div>
                        <div className="flex flex-col items-center border-2 p-2 border-green-900/80 bg-green-700/20 rounded-tl-2xl rounded-br-2xl">
                            <small className=" opacity-80 text-gray-900">Kalaino Barcode</small>
                            <div className="text-4xl font-[Barcode]  text-gray-900">$0.00</div>
                        </div>

                    </div>
                </div>
            </div>
            <br />
            <div className="w-full px-10 flex justify-center">
                <button onClick={() => setShow(true)}><Card blur={true} /></button>
            </div>
            <br />
            <br />
            <br />
            <br />
        </div>
    )
};

export default Profile;




