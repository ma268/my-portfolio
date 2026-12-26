// Runs after `react-scripts build`. Renders the app into build/index.html so
// crawlers and AI agents that don't run JavaScript still see the content, then
// writes the same content as Markdown to build/index.md.
process.env.NODE_ENV = "production";
process.env.BABEL_ENV = "production";

const fs = require("fs");
const path = require("path");
const babel = require("@babel/core");
const TurndownService = require("turndown");

const root = path.join(__dirname, "..");
const src = path.join(root, "src") + path.sep;
const build = path.join(root, "build");
const { files } = require(path.join(build, "asset-manifest.json"));

const compileJs = require.extensions[".js"];
require.extensions[".js"] = (module, filename) => {
  if (!filename.startsWith(src)) return compileJs(module, filename);
  // Analytics must not load or send events during a build.
  if (filename === path.join(src, "analytics.js")) {
    module.exports = { track: () => {} };
    return;
  }
  const { code } = babel.transformFileSync(filename, {
    babelrc: false,
    configFile: false,
    presets: [[require.resolve("babel-preset-react-app"), { runtime: "automatic" }]],
    plugins: [require.resolve("@babel/plugin-transform-modules-commonjs")],
  });
  module._compile(code, filename);
};

require.extensions[".webp"] = (module, filename) => {
  const url = files[`static/media/${path.basename(filename)}`];
  if (!url) throw new Error(`No built asset found for ${filename}`);
  module.exports = url;
};

const React = require("react");
const { renderToString } = require("react-dom/server");
const App = require("../src/App").default;

const markup = renderToString(React.createElement(App));

const htmlPath = path.join(build, "index.html");
const html = fs.readFileSync(htmlPath, "utf8");
const emptyRoot = '<div id="root"></div>';
if (!html.includes(emptyRoot)) {
  throw new Error("build/index.html has no empty #root to prerender into");
}
fs.writeFileSync(
  htmlPath,
  html.replace(emptyRoot, () => `<div id="root">${markup}</div>`)
);

const SITE_URL = "https://www.michaelasaad.com";
const turndown = new TurndownService({ headingStyle: "atx" });
turndown.remove(["nav", "form", "iframe"]);
turndown.addRule("images", { filter: "img", replacement: () => "" });
turndown.addRule("links", {
  filter: "a",
  replacement: (content, node) => {
    // Icon-only links have no text, so use their aria-label.
    const text = content.trim() || node.getAttribute("aria-label");
    const url = new URL(node.getAttribute("href"), SITE_URL).href;
    const gap = node.nextSibling && node.nextSibling.nodeName === "A" ? " " : "";
    return `[${text}](${url})${gap}`;
  },
});

fs.writeFileSync(path.join(build, "index.md"), turndown.turndown(markup) + "\n");
console.log("Prerendered build/index.html and build/index.md");
