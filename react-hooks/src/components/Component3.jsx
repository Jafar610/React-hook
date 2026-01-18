import React from "react";
import { MyContext } from "../App";

function Component3() {
  return (
    <MyContext.Consumer>
      {(data) => {
       return (
        <div>
            <h1>Greating </h1>
            <h2>{data}</h2>
        </div>
       )
      }}
    </MyContext.Consumer>
  );
}

export default Component3;
