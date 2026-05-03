import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { ADD_SOCIAL, back } from "../redux/actions";

export default function Social() {
  const dispatch = useDispatch();
  const [social, setSocial] = useState("");

  return (
    <div>
      <h3>Add your Social Media Links</h3>

      <input name="Social" onChange={(e)=>setSocial(e.target.value)} />

      <button id="add_social" onClick={()=>dispatch({type:ADD_SOCIAL, payload:social})}>Add</button>

      <br />

      <button id="back" onClick={()=>dispatch(back())}>BACK</button>

      <button id="save_continue" onClick={()=>{
        alert("Resume Saved!");
      }}>
        SAVE AND CONTINUE
      </button>
    </div>
  );
}