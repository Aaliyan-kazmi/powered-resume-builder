import React, { useEffect, useRef } from "react"
import { CiLocationOn } from "react-icons/ci"
import { FaPhoneAlt } from "react-icons/fa"

import { MdAlternateEmail } from "react-icons/md"
import { IoIosLink } from "react-icons/io"
import { FaLinkedin } from "react-icons/fa6"
import { FaGithub } from "react-icons/fa"
import { Link } from "react-router-dom"
import { doc, onSnapshot, collection, getDoc } from "firebase/firestore"
import { db } from "../../../firebase/firebase"
import { useState } from "react"
import html2canvas from "html2canvas"
import jsPDF from "jspdf"

// import { useParams } from "react-router-dom"

export default function Preview({ docId }) {
  // const [userData, setUserData] = useState(null)
  // console.log(docId)
  const [postData, setPostData] = useState(null)
  // const printRef = useRef(null)

  useEffect(() => {
    const docRef = doc(db, "ResumePosts", docId)

    const unsubscribe = onSnapshot(docRef, (docSnap) => {
      setPostData(docSnap.data())
    })
    return () => unsubscribe()
  }, [docId])

  console.log(postData)

  // console.log(JSON.stringify(postData))

  // PDF_Btn button
  const printRef = useRef()

  const PDF_Btn = async () => {
    const element = printRef.current
    if (!element) return

    element.querySelectorAll("*").forEach((el) => {
      const styles = getComputedStyle(el)
      if (styles.color.includes("oklch")) el.style.color = "#000000"
      if (styles.backgroundColor.includes("oklch"))
        el.style.backgroundColor = "#ffffff"
    })

    const canvas = await html2canvas(element, { scale: 2 })
    const imgData = canvas.toDataURL("image/png")

    const pdf = new jsPDF("p", "mm", "a4")
    const pdfWidth = pdf.internal.pageSize.getWidth()
    const pdfHeight = pdf.internal.pageSize.getHeight()
    let imgWidth = pdfWidth
    let imgHeight = (canvas.height * imgWidth) / canvas.width

    if (imgHeight > pdfHeight) {
      const ratio = pdfHeight / imgHeight
      imgHeight = pdfHeight
      imgWidth = imgWidth * ratio
    }

    const xOffset = (pdfWidth - imgWidth) / 2
    const yOffset = (pdfHeight - imgHeight) / 2

    pdf.addImage(imgData, "PNG", xOffset, yOffset, imgWidth, imgHeight)
    pdf.save("Resume.pdf")
  }

  if (!postData) return <div>Loading...</div>
  return (
    <div className=" CV_height_set">
      <div
        className="CV_Preview"
        ref={printRef}
        style={{ color: "#123456", backgroundColor: "#ffffff" }}>
        <div className="CV_Template_001">
          <div>
            <div className="Cv_Header">
              <div className="Cv_image_user">
                <img src={postData.picture} alt="" />
              </div>
              <h1>{postData.name}</h1>
              <h3>{postData.headline}</h3>
            </div>

            <div className="contact_header">
              <div className="Contact_Cv_area">
                <CiLocationOn size={15} />
                <p>{postData.location}</p>
              </div>
              <div className="Contact_Cv_area">
                <FaPhoneAlt />
                <p> {postData.phone}</p>
              </div>
              <div className="">
                <Link to={"/email"} className="Contact_Cv_area">
                  <MdAlternateEmail />
                  <p>{postData.email} </p>
                </Link>
              </div>

              <div className="contact_header">
                <Link to={postData.website} target="_blank">
                  <div className="Contact_Cv_area">
                    <IoIosLink />
                    <p>{postData.website}</p>
                  </div>
                </Link>
              </div>
            </div>

            <div className="contact_header">
              <div>
                <Link
                  to={postData.linkedIn}
                  target="_blank"
                  className="Contact_Cv_area">
                  <FaLinkedin size={16} className="text-blue-800 mr-0.5" />
                  <p>{postData.linkedIn}</p>
                </Link>
              </div>

              <div>
                <Link
                  to={postData.github}
                  target="_blank"
                  className="Contact_Cv_area">
                  <FaGithub size={16} />
                  <p> {postData.github}</p>
                </Link>
              </div>
            </div>
          </div>
          <div>
            <div className="Cv_Summary">
              <h4>Summary</h4>
              <hr />
            </div>

            <div className="Cv_Summary_content">
              <div
                className="Cv_text"
                dangerouslySetInnerHTML={{
                  __html: postData.joditSummary,
                }}
              />
            </div>

            <div className="Cv_Summary">
              <h4>Expirence</h4>
              <hr />
            </div>

            <div className="Expirence">
              <div className="Expirence_Row">
                {postData?.experiences?.map((experiencesData, i) => {
                  return (
                    <div className="Expirence_in_Job" key={i}>
                      <h4>{experiencesData.company}</h4>
                      <p>{experiencesData.role}</p>
                      <p>{experiencesData.location}</p>
                      <h4>jaunary 2109 to present </h4>
                      <div className="Expirence_job_details">
                        <div
                          dangerouslySetInnerHTML={{
                            __html: experiencesData.description,
                          }}></div>
                      </div>
                      <div>
                        <Link
                          to={experiencesData.website}
                          className="Contact_Cv_area">
                          <MdAlternateEmail />
                          <p>{experiencesData.website} </p>
                        </Link>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="Cv_Summary">
              <h4>Certifications</h4>
              <hr />
            </div>

            <div className="Expirence">
              <div className="Expirence_Row">
                {postData?.certificate.map((showCvcertificate, i) => {
                  return (
                    <div className="Expirence_in_Job EducationDetails" key={i}>
                      <h4>{showCvcertificate.title}</h4>
                      <p>{showCvcertificate.institute}</p>
                      <h4>year</h4>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="Cv_Summary">
              <h4>Project</h4>
              <hr />
            </div>

            <div className="Expirence">
              <div className="Expirence_Row">
                {postData?.project?.map((projectData) => {
                  return (
                    <div className="Expirence_in_Job EducationDetails">
                      <h4>{projectData.projectname}</h4>
                      <p>{projectData.duration}</p>
                      <p>
                        <div
                          dangerouslySetInnerHTML={{
                            __html: projectData.projectDescription,
                          }}></div>
                      </p>
                      <p className="mt-2">
                        <Link to={projectData.projectwebsite}>
                          {projectData.projectwebsite}
                        </Link>
                      </p>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="Cv_Summary">
              <h4>Education</h4>
              <hr />
            </div>

            <div className="Expirence">
              <div className="Expirence_Row">
                {postData?.education?.map((educationData) => {
                  return (
                    <div className="Expirence_in_Job EducationDetails">
                      <h4>{educationData.university}</h4>
                      <p>{educationData.program}</p>
                      <h4>{educationData.duration}</h4>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="Cv_Summary">
              <h4>Skills</h4>
              <hr />
            </div>

            <div className="Expirence">
              <div className="Expirence_Row">
                <div className="Expirence_in_Job EducationDetails CV_Skills">
                  {postData?.skills?.map((skillsData, i) => {
                    return (
                      <li key={i}>
                        <h3>{skillsData.skillname}</h3>
                      </li>
                    )
                  })}
                </div>
              </div>
            </div>

            <div className="Cv_Summary">
              <h4>Languages</h4>
              <hr />
            </div>

            <div className="Expirence">
              <div className="Expirence_Row">
                <div className="Expirence_in_Job CV_Skills">
                  {postData?.language?.map((languageData, i) => {
                    return (
                      <li key={i}>
                        <h3>{languageData.Languagesname}</h3>
                      </li>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <button
        onClick={PDF_Btn}
        className="p-2 bg-blue-700  text-white rounded cursor-pointer">
        Download PDF
      </button>
    </div>
  )
}
