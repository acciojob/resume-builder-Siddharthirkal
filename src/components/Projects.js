import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { ADD_PROJECT, DELETE_PROJECT, next, back } from "../redux/actions";

export default function Projects() {
  const dispatch = useDispatch();

  const [proj, setProj] = useState({
    projectName: "",
    techStack: "",
    description: ""
  });

  return (
    <div>
      <h3>Add your Projects</h3>

      <input name="projectName" onChange={(e)=>setProj({...proj, projectName:e.target.value})}/>
      <input name="techStack" onChange={(e)=>setProj({...proj, techStack:e.target.value})}/>
      <input name="description" onChange={(e)=>setProj({...proj, description:e.target.value})}/>

      <button id="add_project" onClick={()=>dispatch({type:ADD_PROJECT, payload:proj})}>Add</button>
      <button id="delete" onClick={()=>dispatch({type:DELETE_PROJECT})}>Delete</button>

      <br />

      <button id="back" onClick={()=>dispatch(back())}>BACK</button>
      <button id="next" onClick={()=>dispatch(next())}>NEXT</button>
    </div>
  );
}