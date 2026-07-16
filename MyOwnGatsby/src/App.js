import React from "react";
import { teas } from "./data.js";
export function App() {
  return React.createElement("div", null, [
    React.createElement(
      "ul",
      null,
      teas.map((tea) =>
        React.createElement(
          "li",
          { style: { color: "purple" }, key: tea.id },
          tea.name,
        ),
      ),
    ),
  ]);
}
