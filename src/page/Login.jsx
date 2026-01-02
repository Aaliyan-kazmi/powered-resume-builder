import React, { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { GoArrowLeft } from "react-icons/go"
import { signInWithEmailAndPassword, signInWithPopup } from "firebase/auth"
import { auth, googleProvider } from "../firebase/firebase"
import { toast } from "react-toastify"

export default function Login() {
  const [password, setPassword] = useState("")
  const [email, setEmail] = useState("")
  const [submitbtnDisabled, setSubmitbtnDisabled] = useState(false)
  const [errorMsg, setErrorMsg] = useState("")
  const navigate = useNavigate()

  const HandleSubmission = (e) => {
    e.preventDefault()
    // console.log(e)

    if (password.length < 6) {
      setErrorMsg("Min 6 characters in password")
      return
    }

    setSubmitbtnDisabled(true)
    signInWithEmailAndPassword(auth, email, password)
      .then(async (res) => {
        setSubmitbtnDisabled(false)
        console.log(res)
        toast.success("login successfull!")
        navigate("/")
      })
      .catch((error) => {
        setErrorMsg(error.message)
        setSubmitbtnDisabled(false)
        console.log(error.message)
      })
  }

  const SignInBtn = async () => {
    await signInWithPopup(auth, googleProvider)
    toast.success("accout succesed!")
    navigate("/")
  }

  return (
    <div className="screenCenter">
      <div className="LoginPage">
        <div className=" backIconSet">
          <Link to={"/"} className="bg-red-400">
            <GoArrowLeft size={25} className="mb-2 GoArrowLeft" />
          </Link>
        </div>
        <h1 className="text-3xl font-semibold pb-2 ml-2 mb-1">Login</h1>
        <form action="" className="p-2" onSubmit={HandleSubmission}>
          <input
            type="email"
            placeholder="Enter email address"
            required
            onChange={(e) => {
              setEmail(e.target.value)
            }}
            value={email}
          />
          <input
            type="password"
            placeholder="Enter Password"
            required
            onChange={(e) => {
              setPassword(e.target.value)
              if (password.length >= 6) {
                setErrorMsg("")
              }
            }}
            value={password}
          />
          <h5 className="Pass_error">{errorMsg}</h5>
          <div className="OR_or">
            <h2>or</h2>
          </div>
          <div className="Connect-With-Google" onClick={SignInBtn}>
            <h2>Connect With Google</h2>
          </div>
          <div className="Bottom_Button">
            <button className="Submit_btn" disabled={submitbtnDisabled}>
              Login
            </button>
            <p>
              Already have an account
              <span>
                <Link to={"/signup"}>SignUp</Link>
              </span>
            </p>
          </div>
        </form>
      </div>
    </div>
  )
}
