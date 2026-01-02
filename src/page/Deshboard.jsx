import React from "react"
import DeshboardHeader from "../Components/Dashboard/DeshboardHeader"
import DeshboardContent from "../Components/Dashboard/DeshboardContent"

export default function Deshboard({ userName, Authenticated }) {
  // console.log("DashboardName:--", name)

  return (
    <div className="Deshboard">
      <DeshboardHeader userName={userName} Authenticated={Authenticated} />
      <DeshboardContent />
    </div>
  )
}
