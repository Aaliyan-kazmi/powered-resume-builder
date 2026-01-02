import React, { useRef } from "react"
import { useState } from "react"
import JoditEditor from "jodit-react"
import { IoMdClose } from "react-icons/io"
import { arrayUnion, doc, updateDoc } from "firebase/firestore"
import { db } from "../../../firebase/firebase"
import { toast } from "react-toastify"

export default function PopopOpenCv({ type, closePopup, id, updateParent }) {
  // console.log(type)

  const editor = useRef(null)
  const [errorMsg, setErrorMsg] = useState("")
  const [currentExp, setCurrentExp] = useState({
    company: "",
    role: "",
    duration: "",
    description: "",
    location: "",
    website: "",
  })
  const [currenteducation, setCurrentEducation] = useState({
    university: "",
    program: "",
    duration: "",
  })

  const [current_certificates, setCurrentCertificates] = useState({
    title: "",
    institute: "",
    year: "",
  })

  const [currentLanguages, setCurrentLanguages] = useState({
    Languagesname: "",
  })

  const [currentSkills, setCurrentSkills] = useState({
    skillname: "",
  })

  const [currentProjects, setCurrentProjects] = useState({
    projectname: "",
    projectDescription: "",
    projectwebsite: "",
  })

  const handleChangepopop = (e) => {
    const { name, value } = e.target

    if (type === "experience") {
      setCurrentExp((prev) => ({ ...prev, [name]: value }))
    }
    if (type === "skills") {
      setCurrentSkills((prev) => ({ ...prev, [name]: value }))
    }
    if (type === "language") {
      setCurrentLanguages((prev) => ({ ...prev, [name]: value }))
    }
    if (type === "project") {
      setCurrentProjects((prev) => ({ ...prev, [name]: value }))
    }
    if (type === "education") {
      setCurrentEducation((prev) => ({ ...prev, [name]: value }))
    }
    if (type === "certificate") {
      setCurrentCertificates((prev) => ({ ...prev, [name]: value }))
    }
  }

  const Popop_From_Handle = async (e) => {
    e.preventDefault()
    if (!id) return

    // only one inuput value checked
    if (type === "experience" && currentExp.company.trim() === "") {
      setErrorMsg("Company is required")
      return
    }
    if (type === "skills" && currentSkills.skillname.trim() === "") {
      setErrorMsg("Skill is required")
      return
    }
    if (type === "project" && currentProjects.projectname.trim() === "") {
      setErrorMsg("Project name is required")
      return
    }

    if (type === "education" && currenteducation.university.trim() === "") {
      setErrorMsg("Institute name is required")
      return
    }

    if (type === "certificate" && current_certificates.title.trim() === "") {
      setErrorMsg("Certificate name is required")
      return
    }

    if (type === "language" && currentLanguages.Languagesname.trim() === "") {
      setErrorMsg("Language is required")
      return
    }

    try {
      const docRef = doc(db, "ResumePosts", id)
      if (updateParent) {
        if (type === "experience") updateParent(currentExp)
        if (type === "skills") updateParent(currentSkills)
        if (type === "language") updateParent(currentLanguages)
        if (type === "project") updateParent(currentProjects)
        if (type === "education") updateParent(currenteducation)
        if (type === "certificate") updateParent(current_certificates)
      }

      // await updateDoc(docRef, { experiences: arrayUnion(currentExp) })

      if (type === "experience") {
        await updateDoc(docRef, { experiences: arrayUnion(currentExp) })
      }
      if (type === "skills") {
        await updateDoc(docRef, { skills: arrayUnion(currentSkills) })
      }
      if (type === "language") {
        await updateDoc(docRef, { language: arrayUnion(currentLanguages) })
      }
      if (type === "project") {
        await updateDoc(docRef, { project: arrayUnion(currentProjects) })
      }
      if (type === "education") {
        await updateDoc(docRef, { education: arrayUnion(currenteducation) })
      }
      if (type === "certificate") {
        await updateDoc(docRef, {
          certificate: arrayUnion(current_certificates),
        })
      }

      closePopup()

      toast.success(type + " successfully!")

      // console.log(type);
    } catch (error) {
      console.log("Error:", error.message)
    }
  }

  return (
    <div className="PopopOpenCv">
      <div className="PopopOpenCv_inner">
        <div className="flex items-center justify-between pr-5">
          <h2 className="text-lg font-semibold pl-3">Add {type} </h2>
          <button onClick={() => closePopup()}>
            <IoMdClose size={20} className="cursor-pointer" />
          </button>
        </div>
        {type === "experience" ? (
          <form action="" className=" p-2" onSubmit={Popop_From_Handle}>
            <div>
              <div className="flex gap-4">
                <div className="input_lable_set w-100!">
                  <label htmlFor="Email">Company</label>
                  <input
                    type="text"
                    placeholder="Company"
                    name="company"
                    onChange={handleChangepopop}
                  />
                  <span className="text-[11px] pl-2 text-red-700">
                    {errorMsg}
                  </span>
                </div>
                <div className="input_lable_set w-100!">
                  <label htmlFor="Website">Position</label>
                  <input
                    type="text"
                    id="Website"
                    placeholder="Position"
                    name="role"
                    onChange={handleChangepopop}
                  />
                </div>
              </div>
            </div>

            <div>
              <div className="flex gap-4">
                <div className="input_lable_set w-100!">
                  <label htmlFor="Email">Date or Date Range</label>
                  <input
                    type="text"
                    placeholder="March 2023 - Present"
                    id="Email"
                    name="duration"
                    onChange={handleChangepopop}
                  />
                </div>
                <div className="input_lable_set w-100!">
                  <label htmlFor="Location">Location</label>
                  <input
                    type="text"
                    id="Location"
                    placeholder=""
                    name="location"
                    onChange={handleChangepopop}
                  />
                </div>
              </div>
            </div>
            <div>
              <div className="input_lable_set link-website-full ">
                <label htmlFor="">Website </label>
                <input
                  type="text"
                  placeholder="www.example.com"
                  name="website"
                  onChange={handleChangepopop}
                />
              </div>
            </div>

            <div className="mt-4">
              <JoditEditor
                ref={editor}
                value={currentExp.description}
                onChange={(newContent) =>
                  setCurrentExp((prev) => ({
                    ...prev,
                    description: newContent,
                  }))
                }
              />
            </div>
            <div className="flex justify-end">
              <button type="submit" className="ai-btn">
                Create
              </button>
            </div>
          </form>
        ) : (
          ""
        )}

        {/* Skills */}

        {type === "skills" ? (
          <form action="" className=" p-2" onSubmit={Popop_From_Handle}>
            <div>
              <div className="flex gap-4">
                <div className="input_lable_set w-100!">
                  <label htmlFor="Email">Skills</label>
                  <input
                    type="text"
                    placeholder="Skills"
                    name="skillname"
                    onChange={handleChangepopop}
                  />
                  <span className="text-[11px] pl-2 text-red-700">
                    {errorMsg}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex justify-end">
              <button type="submit" className="ai-btn">
                Create
              </button>
            </div>
          </form>
        ) : (
          ""
        )}

        {/* project */}

        {type === "project" ? (
          <form action="" className=" p-2" onSubmit={Popop_From_Handle}>
            <div>
              <div className="flex gap-4">
                <div className="input_lable_set w-100!">
                  <label htmlFor="Email">Project Name</label>
                  <input
                    type="text"
                    placeholder="Company"
                    name="projectname"
                    onChange={handleChangepopop}
                  />
                  <span className="text-[11px] pl-2 text-red-700">
                    {errorMsg}
                  </span>
                </div>
                <div className="input_lable_set w-100!">
                  <label htmlFor="">Website Link</label>
                  <input
                    type="text"
                    placeholder="www.example.com"
                    name="projectwebsite"
                    onChange={handleChangepopop}
                  />
                </div>
              </div>
            </div>

            <div className="mt-4">
              <JoditEditor
                ref={editor}
                value={currentProjects.projectDescription}
                onChange={(content) =>
                  setCurrentProjects((prev) => ({
                    ...prev,
                    projectDescription: content,
                  }))
                }
              />
            </div>
            <div className="flex justify-end">
              <button type="submit" className="ai-btn">
                Create
              </button>
            </div>
          </form>
        ) : (
          ""
        )}

        {/* language */}

        {type === "language" ? (
          <form action="" className=" p-2" onSubmit={Popop_From_Handle}>
            <div>
              <div className="flex gap-4">
                <div className="input_lable_set w-100!">
                  <label htmlFor="Email">Language</label>
                  <input
                    type="text"
                    placeholder="language"
                    name="Languagesname"
                    onChange={handleChangepopop}
                  />
                  <span className="text-[11px] pl-2 text-red-700">
                    {errorMsg}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex justify-end">
              <button type="submit" className="ai-btn">
                Create
              </button>
            </div>
          </form>
        ) : (
          ""
        )}

        {/* education */}

        {type === "education" ? (
          <form action="" className=" p-2" onSubmit={Popop_From_Handle}>
            <div>
              <div className="flex gap-4">
                <div className="input_lable_set w-100!">
                  <label htmlFor="Email">Institute Name</label>
                  <input
                    type="text"
                    placeholder="Company"
                    name="university"
                    onChange={handleChangepopop}
                  />
                  <span className="text-[11px] pl-2 text-red-700">
                    {errorMsg}
                  </span>
                </div>
                <div className="input_lable_set w-100!">
                  <label htmlFor="Website">Program</label>
                  <input
                    type="text"
                    id="Website"
                    placeholder="Position"
                    name="program"
                    onChange={handleChangepopop}
                  />
                </div>
              </div>
            </div>

            <div>
              <div className="input_lable_set link-website-full ">
                <label htmlFor="">Duration </label>
                <input
                  type="text"
                  placeholder="April -2202"
                  name="duration"
                  onChange={handleChangepopop}
                />
              </div>
            </div>

            <div className="flex justify-end">
              <button type="submit" className="ai-btn">
                Create
              </button>
            </div>
          </form>
        ) : (
          ""
        )}

        {/* certificate */}

        {type === "certificate" ? (
          <form action="" className=" p-2" onSubmit={Popop_From_Handle}>
            <div>
              <div className="flex gap-4">
                <div className="input_lable_set w-100!">
                  <label htmlFor="Email">Name</label>
                  <input
                    type="text"
                    placeholder=""
                    name="title"
                    onChange={handleChangepopop}
                  />
                  <span className="text-[11px] pl-2 text-red-700">
                    {errorMsg}
                  </span>
                </div>
                <div className="input_lable_set w-100!">
                  <label htmlFor="Institute">Institute Name</label>
                  <input
                    type="text"
                    id="WebsiteInstitute"
                    placeholder="institute name"
                    name="institute"
                    onChange={handleChangepopop}
                  />
                </div>
              </div>
            </div>

            <div>
              <div className="input_lable_set link-website-full ">
                <label htmlFor="">Duration </label>
                <input
                  type="text"
                  placeholder="year- 2020"
                  name="year"
                  onChange={handleChangepopop}
                />
              </div>
            </div>

            <div className="flex justify-end">
              <button type="submit" className="ai-btn">
                Create
              </button>
            </div>
          </form>
        ) : (
          ""
        )}
      </div>
    </div>
  )
}
