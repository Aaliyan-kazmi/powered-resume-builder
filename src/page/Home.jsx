import { signOut } from "firebase/auth"
import React, { useState } from "react"
import { IoIosArrowForward } from "react-icons/io"
import { Link, useNavigate } from "react-router-dom"
import { toast } from "react-toastify"
import { auth } from "../firebase/firebase"

export default function Home({ name, Authenticated }) {
  const navigate = useNavigate()

  console.log("Home page data:--", name)

  const logout = async () => {
    await signOut(auth)
    toast.success("sign out successful!")
    navigate("/")
  }

  return (
    <div className="">
      <div className="TopHeader">
        <div className="Custom_Container">
          <header className="flex justify-between items-center p-1">
            <div className="Logo">
              <h1 className="">
                <h1 className="longLogo">
                  Aykays <span className="text-red-600">Agency </span>
                </h1>
                <h2 className="shortLogo">
                  A <span className="text-red-600">K</span>
                </h2>
              </h1>
            </div>
            {Authenticated ? null : (
              <div className="">
                <Link to={"/login"}>
                  <button className="getStartbtn">Get Started</button>
                </Link>
              </div>
            )}

            {Authenticated ? (
              <div className="flex gap-5">
                <Link to={"/deshboard"}>
                  <button className="getStartbtn">Deshboard</button>
                </Link>

                <button className="getStartbtn" onClick={logout}>
                  logout
                </button>
              </div>
            ) : null}
          </header>
        </div>
      </div>
      <div className="herosection ">
        <div className="Custom_Container">
          <div className="Hero-inner">
            <div className="Start-building">
              <h1 className="">
                Start building a Resume for
                <br /> your next Job
              </h1>
              <h6 className="text-gray-600">
                Lorem ipsum dolor sit amet consectetur adipisicing.
              </h6>
              <div className="two_btn flex gap-5 mt-5 justify-center items-center">
                <Link to={`${Authenticated ? "/deshboard" : "/login"}`}>
                  <button className="getStartbtn">
                    Get Started
                    <IoIosArrowForward size={16} />
                  </button>
                </Link>
                <button className="getStartbtn learn-More bg-gary-100">
                  learn More
                </button>
              </div>
            </div>
            <div></div>
          </div>
        </div>
      </div>
      <br />
    </div>
  )
}
