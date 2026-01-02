import React, { useEffect } from "react"
import CreateResumeButton from "./CreateResumeButton"
import { FaFolderOpen } from "react-icons/fa"
import { MdDelete } from "react-icons/md"
import { useState } from "react"
import { collection, onSnapshot, deleteDoc, doc } from "firebase/firestore"
import { db } from "../../firebase/firebase"
import { useNavigate } from "react-router-dom"
import imageCV from "../../assets/images/kakuna1.jpg"
export default function ResumeList() {
  const [all_resume, setAll_Resume] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    const RealTimeResumeList = onSnapshot(
      collection(db, "ResumePosts"),
      (snapshot) => {
        const Template_List = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }))
        setAll_Resume(Template_List)
      },
      (error) => {
        console.log("Realtime error:", error)
      }
    )

    return () => RealTimeResumeList()
  }, [])

  const Delete_CV_List = (del_ID) => {
    console.log(del_ID)
    const Confirm_Msg = window.confirm("Delete this blog?")
    if (!Confirm_Msg) return

    try {
      deleteDoc(doc(db, "ResumePosts", del_ID))
      setAll_Resume((prev) => prev.filter((item) => item.id !== del_ID))
    } catch (error) {
      console.log("Error Deleting Resume-", error)
    }
  }

  // console.log(all_resume)

  return (
    <div className="ResumeList">
      <CreateResumeButton />
      {all_resume.map((items, index) => {
        return (
          <div className="ResumeListContent" key={index}>
            <div className="Resume-Template-show">
              <div className="Resume-Template-show-inner">
                <img src={imageCV} alt="" />
                {/* <h1 className="text-lg">syed</h1> */}
              </div>
              <div className="Resume-Template-title ">
                <div>
                  <h2>{items.title}</h2>
                  <h5>
                    {items.createdAt
                      ? new Date(
                          items.createdAt.seconds * 1000
                        ).toLocaleDateString()
                      : "No Date"}
                  </h5>
                </div>
                <div className="flex gap-1">
                  <button
                    className="openIcon"
                    onClick={() => navigate(`/all_resume/${items.id}`)}>
                    <FaFolderOpen size={20} />
                  </button>
                  <button
                    className="openIcon text-red-700!"
                    onClick={() => Delete_CV_List(items.id)}>
                    <MdDelete size={20} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
