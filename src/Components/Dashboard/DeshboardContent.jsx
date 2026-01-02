import React from "react"
import ResumeList from "./ResumeList"

export default function DeshboardContent() {
  return (
    <div className="DeshboardContent mt-2">
      <div className="Custom_Container">
        <div className="resume_content">
          <ResumeList />
        </div>
      </div>
    </div>
  )
}
