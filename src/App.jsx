import { Routes, Route } from "react-router-dom"
import "./App.css"
import Login from "./page/Login"
import SignUp from "./page/SignUp"
import Home from "./page/Home"
import Deshboard from "./page/Deshboard"
import { useEffect } from "react"
import { auth } from "./firebase/firebase"
import { useState } from "react"
import ErrorPage from "./page/ErrorPage"
import ResumeManager from "./Components/Resume-Manager/ResumeManager"

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [userName, setuserName] = useState()

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (user) {
        setuserName(user.displayName)
        setIsAuthenticated(true)
      } else {
        setuserName("")
        setIsAuthenticated(false)
      }
    })

    return () => unsubscribe()
  }, [])
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<SignUp />} />
      <Route
        path="/"
        element={<Home name={userName} Authenticated={isAuthenticated} />}
      />

      <Route
        path="/deshboard"
        element={
          isAuthenticated ? (
            <Deshboard userName={userName} Authenticated={isAuthenticated} />
          ) : (
            <ErrorPage />
          )
        }
      />
      <Route path="/errorpage" element={<ErrorPage />} />

      <Route
        path="/all_resume/:id"
        element={isAuthenticated ? <ResumeManager /> : <ErrorPage />}
      />
    </Routes>
  )
}

export default App
