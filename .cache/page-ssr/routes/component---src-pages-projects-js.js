"use strict";
exports.id = 429;
exports.ids = [429];
exports.modules = {

/***/ 1912:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {


// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  A: () => (/* binding */ PostPreview)
});

// EXTERNAL MODULE: external "D:\\LDPlayer\\k12t12\\code\\k12t12\\k12t12\\node_modules\\react\\index.js"
var external_D_LDPlayer_k12t12_code_k12t12_k12t12_node_modules_react_index_js_ = __webpack_require__(2793);
// EXTERNAL MODULE: ./.cache/gatsby-browser-entry.js + 11 modules
var gatsby_browser_entry = __webpack_require__(123);
// EXTERNAL MODULE: ./node_modules/gatsby-plugin-image/dist/gatsby-image.module.js
var gatsby_image_module = __webpack_require__(4722);
;// ./src/styles/postPrev.module.css
// Exports
var mainBlock = "postPrev-module--mainBlock--0c716";
var content = "postPrev-module--content--b4a71";
var links = "postPrev-module--links--8b0b0";

;// ./src/components/PostPreview.js
function PostPreview({slug,title,icon,page,lang}){const imageData=(0,gatsby_image_module/* getImage */.Qp)(icon);return/*#__PURE__*/external_D_LDPlayer_k12t12_code_k12t12_k12t12_node_modules_react_index_js_.createElement("div",{className:mainBlock},title,/*#__PURE__*/external_D_LDPlayer_k12t12_code_k12t12_k12t12_node_modules_react_index_js_.createElement("div",{className:content},/*#__PURE__*/external_D_LDPlayer_k12t12_code_k12t12_k12t12_node_modules_react_index_js_.createElement(gatsby_image_module/* GatsbyImage */.mV,{image:imageData,alt:"f"}),/*#__PURE__*/external_D_LDPlayer_k12t12_code_k12t12_k12t12_node_modules_react_index_js_.createElement("div",{className:links},/*#__PURE__*/external_D_LDPlayer_k12t12_code_k12t12_k12t12_node_modules_react_index_js_.createElement(gatsby_browser_entry.Link,{to:"/"+slug}," ",lang==="ru"?"статья":"post"," "),/*#__PURE__*/external_D_LDPlayer_k12t12_code_k12t12_k12t12_node_modules_react_index_js_.createElement("a",{href:page}," ",lang==="ru"?"сайт":"page"," "))));}const query="2756048649";

/***/ }),

/***/ 3049:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Head: () => (/* binding */ Head),
/* harmony export */   "default": () => (/* binding */ ProjectsPage)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(2793);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _components_Layout__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(3680);
/* harmony import */ var _components_PostPreview__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(1912);
/* harmony import */ var _styles_projects_module_css__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(9834);
function ProjectsPage({data,location}){const posts=data.allMarkdownRemark.edges;const previews=posts.map(el=>/*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_components_PostPreview__WEBPACK_IMPORTED_MODULE_2__/* ["default"] */ .A,{icon:el.node.frontmatter.heroImage,title:el.node.frontmatter.title,key:el.node.id,slug:el.node.frontmatter.slug,page:el.node.frontmatter.page}));return/*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_components_Layout__WEBPACK_IMPORTED_MODULE_1__/* ["default"] */ .A,{location:location},/*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("h1",null," Projects "),/*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("hr",null),"More or less finished projects that I thought were worth publishing",/*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div",{className:_styles_projects_module_css__WEBPACK_IMPORTED_MODULE_3__/* .prevs */ .d},previews));}const query="3708071573";const Head=()=>/*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("title",null," projects ");

/***/ }),

/***/ 9834:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   d: () => (/* binding */ prevs)
/* harmony export */ });
// Exports
var prevs = "projects-module--prevs--cf170";


/***/ })

};
;
//# sourceMappingURL=component---src-pages-projects-js.js.map