import React, { useReducer } from "react";

// Initial State
const initialState = { count: 0 };

// Reducer Function
const reducer = (state, action) => {
  switch (action.type) {
    case "INC":
      return { count: state.count + 5 };

    case "DEC":
      return { count: state.count - 5 };

    case "RESET":
      return { count: 0 };

    default:
      return state;
  }
};

const App = () => {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Counter with Step</h2>
      <h1>{state.count}</h1>

      <button onClick={() => dispatch({ type: "INC" })}>
        +5
      </button>

      <button
        onClick={() => dispatch({ type: "DEC" })}
        style={{ margin: "0 10px" }}
      >
        -5
      </button>

      <button onClick={() => dispatch({ type: "RESET" })}>
        Reset
      </button>
    </div>
  );
};

export default App;
