import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { next, back } from "../redux/actions";

export default function Navigation() {
  const dispatch = useDispatch();
  const step = useSelector((state) => state.step);

  return (
    <div className="buttons">
      {step > 1 && (
        <button id="back" onClick={() => dispatch(back())}>
          BACK
        </button>
      )}

      {step < 5 && (
        <button id="next" onClick={() => dispatch(next())}>
          NEXT
        </button>
      )}

      {step === 5 && (
        <button id="save_continue">
          SAVE AND CONTINUE
        </button>
      )}
    </div>
  );
}