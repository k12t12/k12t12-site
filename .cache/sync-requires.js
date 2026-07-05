
// prefer default export if available
const preferDefault = m => (m && m.default) || m


exports.components = {
  "component---src-pages-404-js": preferDefault(require("D:\\LDPlayer\\k12t12\\code\\k12t12\\k12t12\\src\\pages\\404.js")),
  "component---src-pages-games-js": preferDefault(require("D:\\LDPlayer\\k12t12\\code\\k12t12\\k12t12\\src\\pages\\games.js")),
  "component---src-pages-index-js": preferDefault(require("D:\\LDPlayer\\k12t12\\code\\k12t12\\k12t12\\src\\pages\\index.js")),
  "component---src-pages-markdown-remark-frontmatter-slug-js": preferDefault(require("D:\\LDPlayer\\k12t12\\code\\k12t12\\k12t12\\src\\pages\\{markdownRemark.frontmatter__slug}.js")),
  "component---src-pages-projects-js": preferDefault(require("D:\\LDPlayer\\k12t12\\code\\k12t12\\k12t12\\src\\pages\\projects.js")),
  "component---src-pages-ru-games-js": preferDefault(require("D:\\LDPlayer\\k12t12\\code\\k12t12\\k12t12\\src\\pages\\ru\\games.js")),
  "component---src-pages-ru-index-js": preferDefault(require("D:\\LDPlayer\\k12t12\\code\\k12t12\\k12t12\\src\\pages\\ru\\index.js")),
  "component---src-pages-ru-projects-js": preferDefault(require("D:\\LDPlayer\\k12t12\\code\\k12t12\\k12t12\\src\\pages\\ru\\projects.js"))
}

