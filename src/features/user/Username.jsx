import {  useSelector } from "react-redux"
function Username() {
  const userName = useSelector((state) => state.user.userName)  
  return (
    <div className=" hidden md:block text-sm font-semibold">
  {userName ? `Hello, ${userName}` : "You are not logged in"}
    </div>
  )
}

export default Username
