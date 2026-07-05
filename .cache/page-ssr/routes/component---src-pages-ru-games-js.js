"use strict";
exports.id = 516;
exports.ids = [516];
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

/***/ 5446:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Head: () => (/* binding */ Head),
/* harmony export */   "default": () => (/* binding */ GamesPage)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(2793);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _components_Layout__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(3680);
/* harmony import */ var _components_PostPreview__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(1912);
/* harmony import */ var _styles_projects_module_css__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(9834);
function GamesPage({data,location}){const posts=data.allMarkdownRemark.edges;const previews=posts.map(el=>/*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_components_PostPreview__WEBPACK_IMPORTED_MODULE_2__/* ["default"] */ .A,{icon:el.node.frontmatter.heroImage,title:el.node.frontmatter.title,key:el.node.id,slug:el.node.frontmatter.slug,page:el.node.frontmatter.page,lang:"ru"}));return/*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_components_Layout__WEBPACK_IMPORTED_MODULE_1__/* ["default"] */ .A,{lang:"ru",location:location},/*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("h1",null," \u0418\u0433\u0440\u044B "),/*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("hr",null),"\u041D\u0435\u0431\u043E\u043B\u044C\u0448\u0438\u0435 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u043D\u044B\u0435 \u0438\u0433\u0440\u044B, \u0431\u043E\u043B\u044C\u0448\u0438\u043D\u0441\u0442\u0432\u043E \u0438\u0437 \u043A\u043E\u0442\u043E\u0440\u044B\u0445 \u0441\u043E\u0437\u0434\u0430\u043D\u044B \u0432 \u043A\u043E\u0440\u043E\u0442\u043A\u0438\u0435 \u0441\u0440\u043E\u043A\u0438 \u0432 \u0440\u0430\u043C\u043A\u0430\u0445 \u0433\u0435\u0439\u043C\u0434\u0436\u0435\u043C\u043E\u0432.",/*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div",{className:_styles_projects_module_css__WEBPACK_IMPORTED_MODULE_3__/* .prevs */ .d},previews));}const query="1066515241";const Head=()=>/*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("title",null," games ");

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
//# sourceMappingURL=component---src-pages-ru-games-js.js.map