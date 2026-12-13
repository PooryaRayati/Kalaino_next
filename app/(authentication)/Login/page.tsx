"use client"

import Link from 'next/link';
import Logo from '../../../elements/Logo'
import Card from "../../../elements/notification"
import Submit_but from '../../../elements/button'
import Loader from '../../../elements/Loader'
import axios from 'axios';
import { useFormik } from 'formik';
import React, { useEffect, useState } from "react";

type FormValues = {
    username: string;
    password: string;
}

const AuthPage = () => {
    const [show, setShow] = useState(true)
    const [status, setStatus] = useState(true)
    const [Pending, setPending] = useState(false)
    const [Loading_s, setLoading_s] = useState(true)
    const [type, setType] = useState("password")
    const [notifState, setNotifState] = useState("hidden")
    const [notiftextup, setNotiftextup] = useState("Success message")
    const [notiftextDown, setNotiftextDown] = useState("Everything seems great")
    const [isSmall, setIsSmall] = useState(false);
    const [allAccounts, setAllAccounts] = useState<FormValues[]>([]);


    function change() {
        setShow(!show)
        setType(type == "password" ? "text" : "password")
    }


    useEffect(() => {
        const call_accounts = async () => {
            try {
                const response = await axios.get("https://68b33375c28940c9e69e683e.mockapi.io/api_poorix/v1/Accounts")
                setLoading_s(false)
                setAllAccounts(response.data)
                // console.log(allAccounts)
                return response;
            } catch (error) {
                setNotiftextup("Error message")
                setNotiftextDown("error !!! try again")
                setNotifState("flex")
            }
        }
        call_accounts()

        function checkWidth() {
            setIsSmall(window.innerWidth < 440);
        }
        checkWidth(); // بار اول
        window.addEventListener("resize", checkWidth);

        return () => window.removeEventListener("resize", checkWidth);
    }, []);

    const formik = useFormik({
        initialValues: {
            username: "",
            password: ""
        },
        onSubmit: (values) => {
            setNotifState("hidden")
            console.log(allAccounts)
            if (!values.username) {
                setNotiftextup("Error message")
                setNotiftextDown("Phone number field is empty!!")
                setNotifState("flex")
                setTimeout(() => {
                    setNotifState("hidden")
                }, 4000)
            } else if (values.username.length !== 11) {
                setNotiftextup("Error message")
                setNotiftextDown("Phone number is incorrect")
                setNotifState("flex")
                setTimeout(() => {
                    setNotifState("hidden")
                }, 4000)
            }
            if (!values.password) {
                setNotiftextup("Error message")
                setNotiftextDown("Password field is empty!!")
                setNotifState("flex")
                setTimeout(() => {
                    setNotifState("hidden")
                }, 4000)
            } else if (values.password.length < 8) {
                setNotiftextup("Error message")
                setNotiftextDown("Password Length should > 8")
                setNotifState("flex")
                setTimeout(() => {
                    setNotifState("hidden")
                }, 4000)
            }
            if (values.password.length >= 8 && values.username.length == 11) {
                setNotifState("flex")
                setNotiftextup("Success message")
                setNotiftextDown("Everything seems great")
                setPending(true)
            }
            allAccounts.map(item=>{
                if(item.username == values.username && item.password == values.password ){
                    localStorage.setItem("Account", item.username);
                    localStorage.setItem("Password", item.password);
                    window.location.href="/"
                }
            })
            setTimeout(() => {
                setNotifState("hidden")
                setPending(false)
            }, 4000)
        }
    })

    return (
        <div className="flex items-center w-full h-[100vh] justify-center max-w-md mx-[20px]">
            <Card state={notifState} text1={notiftextup} text2={notiftextDown} />
            <div className={`flex relative flex-col w-full h-[450px] border-[1px] ${isSmall ? "border-none" : "rounded-[10px] border-gray-400"} px-10 py-7`}>
                <div className={`flex absolute required: ${Loading_s ? "" : "hidden"} justify-center items-center mx-0 backdrop-blur-md bg-gray-600/60 rounded-[10px] z-2 top-0 left-0 w-full h-full `}><Loader /></div>
                <div className="flex justify-between w-[100%]">
                    <svg className='stroke-red-700 text-red-600' xmlns="http://www.w3.org/2000/svg" width="17px" height="17px" viewBox="0 0 24 24">
                        <circle cx={12} cy={12} r={0} fill="currentColor">
                            <animate attributeName="r" calcMode="spline" dur="1.2s" keySplines=".52,.6,.25,.99" repeatCount="indefinite" values="0;11"></animate>
                            <animate attributeName="opacity" calcMode="spline" dur="1.2s" keySplines=".52,.6,.25,.99" repeatCount="indefinite" values="1;0"></animate>
                        </circle>
                    </svg>
                    <Link href={"/"}>
                        <svg className=' text-gray-600' xmlns="http://www.w3.org/2000/svg" width="40px" height="40px" viewBox="0 0 1024 1024">
                            <path fill="currentColor" d="M754.8 480H160a32 32 0 1 0 0 64h594.8L521.3 777.3a32 32 0 0 0 45.4 45.4l288-288a32 32 0 0 0 0-45.4l-288-288a32 32 0 1 0-45.4 45.4z"></path>
                        </svg>
                    </Link>
                </div>
                <div className="flex w-full justify-center">
                    <Logo />
                </div>
                <div className="flex justify-start">
                    <p> Login to your account (<b><Link className='text-blue-600' href={"/sign-up"}>Create an account?</Link></b>)</p>
                </div>
                <br />
                <form onSubmit={formik.handleSubmit}>

                    <div className="relative w-full px-[10px]" dir="rtl">
                        <input
                            id="username"
                            name='username'
                            autoComplete='on'
                            placeholder=""
                            value={formik.values.username}
                            onChange={formik.handleChange}
                            type={"text"}
                            className="peer w-full rounded-lg border border-gray-400 bg-transparent px-4 py-3 text-sm text-gray-900 outline-none transition-all focus:border-2 focus:border-blue-600 dark:text-white"
                        />


                        <label
                            htmlFor={"username"}
                            className="pointer-events-none absolute right-5 top-1/2 rounded-2xl -translate-y-1/2 bg-white px-1 text-sm text-gray-500 transition-all dark:bg-[#050016]
                            peer-focus:top-0 peer-focus:text-xs peer-focus:text-blue-600 
                            peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-gray-700"
                        >
                            Phone Number
                        </label>
                    </div>
                    <br />
                    <div className="relative w-full px-[10px]" dir="rtl">
                        <input
                            id="username"
                            name='password'
                            placeholder=" "
                            value={formik.values.password}
                            onChange={formik.handleChange}
                            type={type}
                            className="peer w-full rounded-lg border border-gray-400 bg-transparent px-4 py-3 text-sm text-gray-900 outline-none transition-all focus:border-2 focus:border-blue-600 dark:text-white"
                        />

                        <label htmlFor={"password"} className={`absolute left-5 top-1/2 -translate-y-1/2 p-[5px] rounded bg-blue-50 ${status ? "" : "hidden"} dark:bg-[#050016]`} onClick={change}>
                            <svg className={`opacity-[0.7] ${show ? "" : "hidden"}`} xmlns="http://www.w3.org/2000/svg" width="25px" height="25px" viewBox="0 0 24 24">
                                <path fill="currentColor" d="M12 19c.946 0 1.81-.103 2.598-.281l-1.757-1.757c-.273.021-.55.038-.841.038c-5.351 0-7.424-3.846-7.926-5a8.6 8.6 0 0 1 1.508-2.297L4.184 8.305c-1.538 1.667-2.121 3.346-2.132 3.379a1 1 0 0 0 0 .633C2.073 12.383 4.367 19 12 19m0-14c-1.837 0-3.346.396-4.604.981L3.707 2.293L2.293 3.707l18 18l1.414-1.414l-3.319-3.319c2.614-1.951 3.547-4.615 3.561-4.657a1 1 0 0 0 0-.633C21.927 11.617 19.633 5 12 5m4.972 10.558l-2.28-2.28c.19-.39.308-.819.308-1.278c0-1.641-1.359-3-3-3c-.459 0-.888.118-1.277.309L8.915 7.501A9.3 9.3 0 0 1 12 7c5.351 0 7.424 3.846 7.926 5c-.302.692-1.166 2.342-2.954 3.558"></path>
                            </svg>
                            <svg className={`opacity-[0.7] ${show ? "hidden" : ""}`} xmlns="http://www.w3.org/2000/svg" width="25px" height="25px" viewBox="0 0 24 24">
                                <path fill="currentColor" d="M12 9a3.02 3.02 0 0 0-3 3c0 1.642 1.358 3 3 3s3-1.358 3-3s-1.359-3-3-3"></path>
                                <path fill="currentColor" d="M12 5c-7.633 0-9.927 6.617-9.948 6.684L1.946 12l.105.316C2.073 12.383 4.367 19 12 19s9.927-6.617 9.948-6.684l.106-.316l-.105-.316C21.927 11.617 19.633 5 12 5m0 12c-5.351 0-7.424-3.846-7.926-5C4.578 10.842 6.652 7 12 7c5.351 0 7.424 3.846 7.926 5c-.504 1.158-2.578 5-7.926 5"></path>
                            </svg>
                        </label>
                        <label
                            htmlFor={"password"}
                            className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 bg-white px-1 text-sm text-gray-500 transition-all dark:bg-[#050016]
                            peer-focus:top-0 peer-focus:text-xs peer-focus:text-blue-600 
                            peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-gray-700"
                        >
                            Password
                        </label>
                    </div>
                    <br />
                    <Submit_but text="SUBMIT" pending={Pending} />
                </form>
            </div>
        </div>
    )
};

export default AuthPage;
