import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { ADD_EDUCATION, DELETE_EDUCATION, next, back } from "../redux/actions";

export default function Education() {
  const dispatch = useDispatch();

  const [edu, setEdu] = useState({
    courseName: "",
    completionYear: "",
    college: "",
    percentage: ""
  });

  return (
    <div>
      <h3>Add your Education Details</h3>

      <input name="courseName" onChange={(e)=>setEdu({...edu, courseName:e.target.value})}/>
      <input name="completionYear" onChange={(e)=>setEdu({...edu, completionYear:e.target.value})}/>
      <input name="college" onChange={(e)=>setEdu({...edu, college:e.target.value})}/>
      <input name="percentage" onChange={(e)=>setEdu({...edu, percentage:e.target.value})}/>

      <button id="add_education" onClick={() => dispatch({ type: ADD_EDUCATION, payload: edu })}>Add</button>
      <button id="delete" onClick={() => dispatch({ type: DELETE_EDUCATION })}>Delete</button>

      <br />

      <button id="back" onClick={() => dispatch(back())}>BACK</button>
      <button id="next" onClick={() => dispatch(next())}>NEXT</button>
    </div>
  );
}