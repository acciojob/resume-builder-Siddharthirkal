import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { updateProfile, next } from "../redux/actions";
import "../styles/App.css";

export default function Profile() {
  const dispatch = useDispatch();

  const [data, setData] = useState({
    fname: "",
    lname: "",
    phone: "",
    address: "",
    url: ""
  });

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  return (
    <div className="container">

      {/* HEADER */}
      <div className="header">RESUME GENERATOR</div>

      {/* STEPPER */}
      <div className="stepper">
        <div className="step active">1</div>
        <span>Profile Section</span>

        <div className="line"></div>

        <div className="step">2</div>
        <span>Education Section</span>

        <div className="line"></div>

        <div className="step">3</div>
        <span>Skills Sector</span>

        <div className="line"></div>

        <div className="step">4</div>
        <span>Mini Project</span>

        <div className="line"></div>

        <div className="step">5</div>
        <span>Social</span>
      </div>

      {/* FORM CARD */}
      <div className="card">
        <h3>Add your profile details</h3>

        <div className="grid">
          <input name="fname" placeholder="First Name" onChange={handleChange}/>
          <input name="lname" placeholder="Last Name" onChange={handleChange}/>
          <input name="phone" placeholder="Phone Number" onChange={handleChange}/>
          <input name="address" placeholder="Address" onChange={handleChange}/>
        </div>

        <label>Profile Image</label>
        <input name="url" type="file" onChange={handleChange}/>

        {/* BUTTONS */}
        <div className="buttons">
          <button id="back" className="back">BACK</button>

          <button id="next" className="next" onClick={()=>{
            dispatch(updateProfile(data));
            dispatch(next());
          }}>
            NEXT
          </button>

          <button id="save_continue" className="save">
            SAVE AND CONTINUE
          </button>
        </div>
      </div>
    </div>
  );
}