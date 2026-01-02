import React from "react"
import { addDoc, collection } from "firebase/firestore"
import { useState } from "react"
import { toast } from "react-toastify"
import { auth, db } from "../../firebase/firebase"

export default function CreateResumeButton() {
  const [resumeTitle, setResumeTitle] = useState("")

  const Create_New_Cv = async () => {
    const addResumeCollectionRef = collection(db, "ResumePosts")

    if (!resumeTitle || resumeTitle.trim() === "") {
      toast.error("Title is empty")
      return
    }

    try {
      await addDoc(addResumeCollectionRef, {
        title: resumeTitle,
        createdAt: new Date(),
      })
      toast.success("Resume created successfully!")
      setResumeTitle("")
    } catch (error) {
      toast.error("Error creating resume: " + error.message)
    }
  }
  return (
    <div className="CreateResumeButton">
      <div className="create_CV_btn">
        <input
          type="text"
          placeholder="Start building your resume..."
          onChange={(e) => {
            setResumeTitle(e.target.value)
          }}
        />

        <button onClick={Create_New_Cv} className="getStartbtn bg-black!">
          Create new Cv
        </button>
      </div>
    </div>
  )
}
