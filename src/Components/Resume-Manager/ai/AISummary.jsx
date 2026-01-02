import React, { useEffect, useRef } from "react"
import { useState } from "react"
import { doc, updateDoc, getDoc } from "firebase/firestore"

import { db } from "../../../firebase/firebase"
import { toast } from "react-toastify"

export default function AISummary({ id }) {
  // console.log(id)

  const [summary, setsummary] = useState("")
  const [content, setContent] = useState("")
  // fetch
  useEffect(() => {
    if (!id) return

    const fetchSummary = async () => {
      const docRef = doc(db, "ResumePosts", id)
      const docSnap = await getDoc(docRef)

      if (docSnap.exists()) {
        setContent(docSnap.data().joditSummary || "")
      }
    }

    fetchSummary()
  }, [id])

  // update
  const handleChangeSummary = (e) => {
    const newContent = e.target.value
    setContent(newContent)
    // console.log(newContent)
    const docRef = doc(db, "ResumePosts", id)
    updateDoc(docRef, { joditSummary: newContent })
  }

  const CallOpenAPI = () => {
    if (!content.trim()) {
      toast.warning("Summary empty")
      return
    }
    setsummary(content)
  }

  return (
    <div className="AISummary">
      <div className="JoditEditor_text">
        <div>
          <textarea
            className="w-full  p-3 rounded"
            rows={8}
            placeholder="Write summary here..."
            value={content}
            onChange={handleChangeSummary}
          />
          <div className="flex justify-end">
            <button type="button" className="ai-btn " onClick={CallOpenAPI}>
              AI Summary
            </button>
          </div>
        </div>
      </div>

      <div className="summary001">
        <h1 className="text-2xl font-bold text-center">Summary</h1>
        <p>{summary}</p>
      </div>
    </div>
  )
}
