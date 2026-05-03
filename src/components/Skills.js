import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { ADD_SKILL, DELETE_SKILL, next, back } from "../redux/actions";

export default function Skills() {
  const dispatch = useDispatch();
  const [skill, setSkill] = useState("");

  return (
    <div>
      <h3>Add your Skills</h3>

      <input name="skill" onChange={(e)=>setSkill(e.target.value)} />

      <button id="add_skill" onClick={()=>dispatch({type:ADD_SKILL, payload:skill})}>Add</button>
      <button id="delete_skill" onClick={()=>dispatch({type:DELETE_SKILL})}>Delete</button>

      <br />

      <button id="back" onClick={()=>dispatch(back())}>BACK</button>
      <button id="next" onClick={()=>dispatch(next())}>NEXT</button>
    </div>
  );
}