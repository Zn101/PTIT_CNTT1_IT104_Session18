import React, { useReducer } from "react";

export default function Increase() {
  const initialState = 0;
  const reducer = (state: number, action: { type: string }): number => {
    switch (action.type) {
      case "increase":
        return state + 1;
      default:
        return state;
    }
  };

  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div>
      <h2>{state}</h2>
      <button onClick={() => dispatch({ type: "increase" })}>
        Increase
      </button>
    </div>
  );
}
