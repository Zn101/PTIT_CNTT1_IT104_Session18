import React, { useReducer } from "react";

export default function InputText() {
    type State = {
    text: string;
  };

  type Action = { type: "setText"; payload: string };
  const initialState: State = { text: "" };

  const reducer = (state: State, action: Action): State => {
    switch (action.type) {
      case "setText":
        return { ...state, text: action.payload };
      default:
        return state;
    }
  };

  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div>
            <h2>{state.text}</h2>
      <input type="text" value={state.text} onChange={(e) => dispatch({ type: "setText", payload: e.target.value })}/>
    </div>
  );
}
