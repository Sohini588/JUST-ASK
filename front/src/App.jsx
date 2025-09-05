import { useEffect } from "react"

import { Outlet} from "react-router-dom"
import { useDispatch } from "react-redux"

import { isLogin } from "./redux/slices/userAuthSlice";
function App() {
  const dispatch=useDispatch();
useEffect(() => {
  dispatch(isLogin({}));
}, [dispatch])
  return (
   <div>
    <Outlet/>
   </div>
  )
}

export default App
