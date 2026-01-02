import React from "react"

import { Link, useParams } from "react-router-dom"
import { CgTemplate } from "react-icons/cg"
import { PiSelectionBackgroundDuotone } from "react-icons/pi"
import { useState } from "react"
import TemplatesCV from "./templates/TemplatesCV"
import BuildMyResume from "./forms/BuildMyResume"
import Preview from "./preview/Preview"
import { FaArrowLeftLong } from "react-icons/fa6"
import { FaEye } from "react-icons/fa"

export default function ResumeManager() {
  const [profilebuilder, setProfileBuilder] = useState("BuildMyResume02")
  const { id } = useParams()

  return (
    <div className="ResumeManager">
      <div className="ResumeManagerRow flex gap-2 items-center justify-between">
        <div className="RM_Col_1 flex">
          <div className="aside_dashboard">
            <button>
              <Link to={"/deshboard"}>
                <FaArrowLeftLong size={18} color="#fff" />
              </Link>
            </button>
            <button
              onClick={() => setProfileBuilder("TemplatesCV01")}
              className={
                profilebuilder === "TemplatesCV01" ? "btn_aside_Active" : ""
              }>
              <PiSelectionBackgroundDuotone size={25} />
            </button>
            <button
              onClick={() => setProfileBuilder("BuildMyResume02")}
              className={
                profilebuilder === "BuildMyResume02" ? "btn_aside_Active" : ""
              }>
              <CgTemplate size={26} />
            </button>
            {/* <button >
              <FaEye size={20}/>
            </button> */}
          </div>

          <div className="BasicResumeData">
            {profilebuilder === "TemplatesCV01" ? <TemplatesCV /> : ""}
            {profilebuilder === "BuildMyResume02" ? <BuildMyResume /> : ""}
          </div>
        </div>

        <div className="RM_Col_2">
          <Preview docId={id} />
        </div>
      </div>
    </div>
  )
}
