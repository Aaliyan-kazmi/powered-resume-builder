import React from "react"
import { TiHome } from "react-icons/ti"
import { PiSignOut } from "react-icons/pi"
import { Link, useNavigate } from "react-router-dom"
import { signOut } from "firebase/auth"
// import { IoIosArrowForward } from "react-icons/io"
import { auth } from "../../firebase/firebase"
import { toast } from "react-toastify"

export default function DeshboardHeader({ userName, Authenticated }) {
  const navigate = useNavigate("")
  

  const Logout = async () => {
    await signOut(auth)
    toast.success("sign out successful!")
    navigate("/")
  }

  return (
    <div className="DeshboardHeader ">
      <div className="Custom_Container">
        <header className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Resumes</h1>
          <div className="flex gap-4 items-center">
            <Link to={"/"}>
              <TiHome size={19} className="text-green-700" />
            </Link>
            <h2 className="text-lg">{userName}</h2>
            <button className="cursor-pointer" onClick={Logout}>
              <PiSignOut size={19} />
            </button>
          </div>
        </header>
      </div>
    </div>
  )
}
