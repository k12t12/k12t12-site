import * as React from "react"
import Navigation from "./Navigation"
import {mainBlock, all} from "../styles/layout.module.css"

export default function Layout({children, lang, location}) {

    return(
        <div className={all}>
    <Navigation lang = {lang} location = {location}> </Navigation>
    <div className={mainBlock}><> {children}</></div>
    </div>
    )
}