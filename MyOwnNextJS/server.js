import express from "express";
import React from "react";
import ReactDOMServer from "react-dom/server";
import { App } from "./src/App.js";
const app = express();

app.get("/", (_, res) => {
  res.send("Hello from hrishikesh");
});

app.get("/ssr", (_, res) => {
  const data = ReactDOMServer.renderToString(React.createElement(App));
  res.setHeader("Content-Type", "text/html");
  res.send(`
    <!doctype html>
    <html lang="en">
    <head>
        <meta charset="UTF-8" />
        <meta
        name="viewport"
        content="width=device-width, initial-scale=1.0"
        />
        <title>SSR Test</title>
    </head>
    <body>
        ${data}
    </body>
    </html>
    `);
});
app.listen(3000, () => console.log("server is listening on port 3000"));
