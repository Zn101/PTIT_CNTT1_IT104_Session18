import React, { useReducer } from "react";

export default function InputRadio() {
  const genderReducer = (state: string, action: { type: string; payload?: string }) => {
    switch (action.type) {
      case "CHANGE":
        return action.payload || state;
      default:
        return state;
    }
  };
  const [gender, dispatch] = useReducer(genderReducer, "male");
  
  return (
    <div style={{ padding: "20px" }}>
      <h3>Chon gioi tinh</h3>
      <div>
        <label>
          <input type="radio" value="male" checked={gender === "male"} onChange={(e) => dispatch({ type: "CHANGE", payload: e.target.value })}/>
          Nam
        </label>
      </div>

      <div>
        <label>
          <input type="radio" value="female" checked={gender === "female"} onChange={(e) => dispatch({ type: "CHANGE", payload: e.target.value })}/>
          Nu
        </label>
      </div>

      <div>
        <label>
          <input type="radio" value="other" checked={gender === "other"} onChange={(e) => dispatch({ type: "CHANGE", payload: e.target.value })}/>
          Khac
        </label>
      </div>

      <h4>Ban chon: {gender}</h4>
    </div>
  );
}
