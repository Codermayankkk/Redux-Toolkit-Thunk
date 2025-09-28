import { useEffect } from "react";
import { useDispatch } from "react-redux";
import type { AppDispatch } from '../store/configStore';
import { commentThunk } from "../store/slices/commentsSlices";

function Dashboard() {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    dispatch(commentThunk({payload : null, callback: (status:number, response:any) => {
      console.log("STATUS", status);
      console.log("RESPONSE", response);
    }}))
  }, [dispatch]);

  return ( 
    <div>
      
    </div>
  )
}

export default Dashboard
