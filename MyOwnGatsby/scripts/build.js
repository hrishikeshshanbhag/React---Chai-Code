import path from "path";
import React from "react";
import ReactDomServer from "react-dom/server";
import { fileURLToPath } from "url";
import fs from "fs-extra";
import { App } from "../src/App.js";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const templatePath = path.join(__dirname, "../src/template.html");
const outputFolder = path.join(__dirname, "../dist");
const outputFilePath = path.join(outputFolder, "index.html");

const template = fs.readFileSync(templatePath, "utf-8");
const content = ReactDomServer.renderToStaticMarkup(React.createElement(App));

const html = template.replace("<!--App-->", content);
console.log(content);
fs.ensureDir(outputFolder);
fs.writeFileSync(outputFilePath, html, "utf-8");
console.log("file writing completed successfully");
