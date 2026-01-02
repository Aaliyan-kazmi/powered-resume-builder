import React, { useEffect, useRef } from "react"
import { IoIosArrowDown } from "react-icons/io"
import { useState } from "react"
import JoditEditor from "jodit-react"
import AISummary from "../ai/AISummary"
import PopopOpenCv from "../PopopOpen/PopopOpenCv"
import { IoMdAdd } from "react-icons/io"
import { useParams } from "react-router-dom"
import { addDoc, collection, doc, updateDoc, getDoc } from "firebase/firestore"
import { db } from "../../../firebase/firebase"
import { MdDelete } from "react-icons/md"
import { toast } from "react-toastify"

export default function BuildMyResume() {
  // console.log(id)
  const { id } = useParams()
  const [accordionOpen, setAccordionOpen] = useState("AccordionBasics")
  const [openExpPopup, setOpenExpPopup] = useState(false)
  const [activePopup, setActivePopup] = useState("")
  const [updatePost, setupdatePost] = useState(null)
  const [basic_profile, setBasic_Profile] = useState({
    picture: "",
    name: "",
    email: "",
    headline: "",
    phone: "",
    linkedIn: "",
    github: "",
    location: "",
    website: "",
  })

  // console.log(updatePost)

  useEffect(() => {
    if (!id) return
    const fetchData = async () => {
      const docSnap = await getDoc(doc(db, "ResumePosts", id))
      if (docSnap.exists()) {
        setupdatePost(docSnap.data())
      } else {
        console.log("No such document!")
      }
    }
    fetchData()
  }, [id])

  useEffect(() => {
    if (!updatePost) return

    setBasic_Profile({
      picture: updatePost.picture || "",
      name: updatePost.name || "",
      email: updatePost.email || "",
      headline: updatePost.headline || "",
      phone: updatePost.phone || "",
      linkedIn: updatePost.linkedIn || "",
      github: updatePost.github || "",
      location: updatePost.location || "",
      website: updatePost.website || "",
    })
  }, [updatePost])

  // console.log(basic_profile.name)

  const handleChange = async (e) => {
    // const name = e.target.name
    // const value = e.target.value
    // console.log(name, value)

    const { name, value } = e.target
    setBasic_Profile((prev) => ({ ...prev, [name]: value }))
    const docRef = doc(db, "ResumePosts", id)
    await updateDoc(docRef, { [name]: value })
  }


  const Delete_Btn = async (section, index) => {
    // console.log(section, index)
    const confirmMsg = window.confirm("Are you sure to delete?")
    if (!confirmMsg) return
    try {
      let updatedSection = (updatePost[section] || []).filter(
        (_, i) => i !== index
      )
      await updateDoc(doc(db, "ResumePosts", id), {
        [section]: updatedSection,
      })
      setupdatePost((prev) => ({ ...prev, [section]: updatedSection }))
      toast.success("Deleted successfully")
    } catch (error) {
      console.log(error)
      toast.error("Delete failed!")
    }
  }

  if (!updatePost) return <div>Loading...</div>

  return (
    <div className="BuildMyResume">
      <div className="BuildMyResume_form">
        <div className="Basics_information">
          <div className="basic_According ">
            <button
              className={`arrowMoveicon ${
                accordionOpen === "AccordionBasics" ? "icon_Move_Rotate" : ""
              } `}
              onClick={() => setAccordionOpen("AccordionBasics")}>
              <IoIosArrowDown size={20} />
            </button>
            <h3 className="heading_basic">Basics</h3>
          </div>
          <div
            className={`Expirence_area  ${
              accordionOpen === "AccordionBasics" ? "ExpAreaShow" : ""
            }`}>
            <div className="userrpofileImg">
              <div className="profile-image">
                <img src={updatePost?.picture} alt="" />
              </div>
              <div className="input_lable_set mt-0!">
                <label htmlFor="picture">Picture</label>
                <input
                  type="text"
                  id="picture"
                  name="picture"
                  value={basic_profile.picture}
                  placeholder="https://..."
                  onChange={handleChange}
                />
              </div>
            </div>
            <div className="input_lable_set  w-100!">
              <label htmlFor="">Full Name</label>
              <input
                type="text"
                placeholder="Name.."
                name="name"
                value={basic_profile.name}
                onChange={handleChange}
              />
            </div>
            <div className="input_lable_set w-100!">
              <label htmlFor="">Headline</label>
              <input
                type="text"
                placeholder="Headline"
                name="headline"
                value={basic_profile.headline}
                onChange={handleChange}
              />
            </div>
            <div className="flex gap-4">
              <div className="input_lable_set w-100!">
                <label htmlFor="Email">Email</label>
                <input
                  type="email"
                  placeholder="jhon@example.com"
                  id="Email"
                  name="email"
                  onChange={handleChange}
                  value={basic_profile.email}
                />
              </div>
              <div className="input_lable_set w-100!">
                <label htmlFor="Website">Website</label>
                <input
                  type="url"
                  id="Website"
                  placeholder="https://example.com"
                  name="website"
                  value={basic_profile.website}
                  onChange={handleChange}
                />
              </div>
            </div>
            <div className="flex gap-4">
              <div className="input_lable_set w-100!">
                <label htmlFor="Phone">Phone</label>
                <input
                  type="number"
                  id="Phone"
                  name="phone"
                  value={basic_profile.phone}
                  placeholder="Phone.."
                  onChange={handleChange}
                />
              </div>
              <div className="input_lable_set w-100!">
                <label htmlFor="Location">Location</label>
                <input
                  type="text"
                  id="Location"
                  placeholder="location.."
                  name="location"
                  value={basic_profile.location}
                  onChange={handleChange}
                />
              </div>
            </div>
            <div className="flex gap-4">
              <div className="input_lable_set w-100!">
                <label htmlFor="LinkedIn">LinkedIn</label>
                <input
                  type="text"
                  id="LinkedIn"
                  placeholder="linkedin.com"
                  name="linkedIn"
                  value={basic_profile.linkedIn}
                  onChange={handleChange}
                />
              </div>
              <div className="input_lable_set w-100!">
                <label htmlFor="Github">Github</label>
                <input
                  type="text"
                  id="Github"
                  placeholder="gtihub.com"
                  name="github"
                  value={basic_profile.github}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>
        </div>
        <div className="Basics_information mt-2 ">
          <div className="basic_According">
            <button
              className={`arrowMoveicon ${
                accordionOpen === "AccordionSummary" ? "icon_Move_Rotate" : ""
              } `}
              onClick={() => setAccordionOpen("AccordionSummary")}>
              <IoIosArrowDown size={20} />
            </button>
            <h3 className="heading_basic">Summary</h3>
          </div>
          <div
            className={`Expirence_area  ${
              accordionOpen === "AccordionSummary" ? "ExpAreaShow" : ""
            }`}>
            <AISummary id={id} />
          </div>
        </div>
        {/* Open Poppop */}
        <div className="Basics_information mt-2  ">
          <div className="basic_According">
            <button
              className={`arrowMoveicon ${
                accordionOpen === "AccordionExpirence" ? "icon_Move_Rotate" : ""
              } `}
              onClick={() => setAccordionOpen("AccordionExpirence")}>
              <IoIosArrowDown size={20} />
            </button>
            <h3 className="heading_basic">Expirence</h3>
          </div>
          <div
            className={`Expirence_area  ${
              accordionOpen === "AccordionExpirence" ? "ExpAreaShow" : ""
            }`}>
            {updatePost?.experiences?.map((expShowData, index) => {
              return (
                <div
                  className="AppendExpirence flex justify-between"
                  key={index}>
                  <div>
                    <h3 className="font-semibold">{expShowData.company}</h3>
                    <p className="text-sm">{expShowData.role}</p>
                  </div>
                  <div>
                    <button onClick={() => Delete_Btn("experiences", index)}>
                      <MdDelete size={20} color="red" />
                    </button>
                  </div>
                </div>
              )
            })}
            <button
              className="Expirence_Add"
              onClick={() => {
                setActivePopup("experience")
                setOpenExpPopup(true)
              }}>
              <IoMdAdd />
              Add a new Items
            </button>
          </div>
        </div>
        <div className="Basics_information mt-2  ">
          <div className="basic_According">
            <button
              className={`arrowMoveicon ${
                accordionOpen === "AccordionSkills" ? "icon_Move_Rotate" : ""
              } `}
              onClick={() => setAccordionOpen("AccordionSkills")}>
              <IoIosArrowDown size={20} />
            </button>
            <h3 className="heading_basic">Skills</h3>
          </div>
          <div
            className={`Expirence_area  ${
              accordionOpen === "AccordionSkills" ? "ExpAreaShow" : ""
            }`}>
            {updatePost.skills.map((skillName, index) => {
              return (
                <div>
                  <div className="AppendExpirence" key={index}>
                    <div>
                      <h3 className="font-semibold">{skillName.skillname}</h3>
                      {/* <p className="text-sm">jounariy froned develoerr</p> */}
                    </div>
                    <div>
                      <button onClick={() => Delete_Btn("skills", index)}>
                        <MdDelete size={20} color="red" />
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
            <button
              className="Expirence_Add"
              onClick={() => {
                setActivePopup("skills")
                setOpenExpPopup(true)
              }}>
              <IoMdAdd />
              Add a new Items
            </button>
          </div>
        </div>

        <div className="Basics_information mt-2">
          <div className="basic_According">
            <button
              className={`arrowMoveicon ${
                accordionOpen === "AccordionProject" ? "icon_Move_Rotate" : ""
              }`}
              onClick={() => setAccordionOpen("AccordionProject")}>
              <IoIosArrowDown size={20} />
            </button>
            <h3 className="heading_basic">Project</h3>
          </div>

          <div
            className={`Expirence_area ${
              accordionOpen === "AccordionProject" ? "ExpAreaShow" : ""
            }`}>
            {updatePost?.project?.map((projectdata, index) => (
              <div className="AppendExpirence flex justify-between" key={index}>
                <div>
                  <h3 className="font-semibold">{projectdata.projectname}</h3>
                  <p className="text-sm">{projectdata.projectwebsite}</p>
                </div>
                <div>
                  <button onClick={() => Delete_Btn("project", index)}>
                    <MdDelete size={20} color="red" />
                  </button>
                </div>
              </div>
            ))}

            <button
              className="Expirence_Add"
              onClick={() => {
                setActivePopup("project")
                setOpenExpPopup(true)
              }}>
              <IoMdAdd />
              Add a new Items
            </button>
          </div>
        </div>

        <div className="Basics_information mt-2  ">
          <div className="basic_According">
            <button
              className={`arrowMoveicon ${
                accordionOpen === "Accordionlanguage" ? "icon_Move_Rotate" : ""
              } `}
              onClick={() => setAccordionOpen("Accordionlanguage")}>
              <IoIosArrowDown size={20} />
            </button>
            <h3 className="heading_basic">language</h3>
          </div>
          <div
            className={`Expirence_area  ${
              accordionOpen === "Accordionlanguage" ? "ExpAreaShow" : ""
            }`}>
            <div>
              {updatePost?.language?.map((lang, index) => (
                <div
                  className="AppendExpirence flex items-center justify-between"
                  key={index}>
                  <div>
                    <h3 className="font-semibold">{lang.Languagesname}</h3>
                    {/* <p className="text-sm">jounariy froned develoerr</p> */}
                  </div>
                  <div>
                    <button onClick={() => Delete_Btn("language", index)}>
                      <MdDelete size={20} color="red" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <button
              className="Expirence_Add"
              onClick={() => {
                setActivePopup("language")
                setOpenExpPopup(true)
              }}>
              <IoMdAdd />
              Add a new Items
            </button>
          </div>
        </div>
        <div className="Basics_information mt-2">
          <div className="basic_According">
            <button
              className={`arrowMoveicon ${
                accordionOpen === "AccordionEducation" ? "icon_Move_Rotate" : ""
              } `}
              onClick={() => setAccordionOpen("AccordionEducation")}>
              <IoIosArrowDown size={20} />
            </button>
            <h3 className="heading_basic">Education</h3>
          </div>
          <div
            className={`Expirence_area  ${
              accordionOpen === "AccordionEducation" ? "ExpAreaShow" : ""
            }`}>
            {updatePost?.education.map((dataeducation, index) => {
              return (
                <div className="AppendExpirence flex justify-between items-center">
                  <div>
                    <h3 className="font-semibold">
                      {dataeducation.university}
                    </h3>
                    <p className="text-sm">{dataeducation.program}</p>
                  </div>
                  <div>
                    <button onClick={() => Delete_Btn("education", index)}>
                      <MdDelete size={20} color="red" />
                    </button>
                  </div>
                </div>
              )
            })}

            <button
              className="Expirence_Add"
              onClick={() => {
                setActivePopup("education")
                setOpenExpPopup(true)
              }}>
              <IoMdAdd />
              Add a new Items
            </button>
          </div>
        </div>
        <div className="Basics_information mt-2 ">
          <div className="basic_According">
            <button
              className={`arrowMoveicon ${
                accordionOpen === "AccordionCertificate"
                  ? "icon_Move_Rotate"
                  : ""
              } `}
              onClick={() => setAccordionOpen("AccordionCertificate")}>
              <IoIosArrowDown size={20} />
            </button>
            <h3 className="heading_basic">Certificate</h3>
          </div>
          <div
            className={`Expirence_area  ${
              accordionOpen === "AccordionCertificate" ? "ExpAreaShow" : ""
            }`}>
            {updatePost?.certificate.map((certificateName, index) => {
              return (
                <div className="AppendExpirence">
                  <div>
                    <h3 className="font-semibold">{certificateName.title}</h3>
                    <p className="text-sm">{certificateName.institute}</p>
                  </div>
                  <div>
                    <button onClick={() => Delete_Btn("certificate", index)}>
                      <MdDelete size={20} color="red" />
                    </button>
                  </div>
                </div>
              )
            })}

            <button
              className="Expirence_Add"
              onClick={() => {
                setActivePopup("certificate")
                setOpenExpPopup(true)
              }}>
              <IoMdAdd />
              Add a new Items
            </button>
          </div>
        </div>
        {activePopup && (
          <PopopOpenCv
            // prop Drilling
            type={activePopup}
            id={id}
            closePopup={() => setActivePopup(false)}
            updateParent={(newItem) => {
              setupdatePost((prev) => ({
                ...prev,
                [activePopup]: [...(prev?.[activePopup] || []), newItem],
              }))
            }}
          />
        )}
      </div>
    </div>
  )
}
