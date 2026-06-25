import * as React from "react"
import { Link } from "gatsby"
import {mainBlock, link, icon, mainLink} from "../styles/navigation.module.css"
import { StaticImage } from "gatsby-plugin-image"

export default function Navigation ({lang, location}) {

return (<div className = {mainBlock}>

<StaticImage className={icon} src="../images/eye.png" alt="f" layout="constrained"  objectFit="contain"></StaticImage>
<Link className={mainLink} to='../'> K12T12</Link>
<hr/>


 {(lang === "ru") ? <Link className={link} to = "/ru/projects"> проекты </Link> : <Link className={link} to = "/projects"> projects </Link>}

{(lang === "ru") ? <Link className={link} to = "/ru/games"> игры </Link> : <Link className={link} to = "/games"> games </Link>}

{ (lang !== "ru") ?
<Link to={(location.pathname === '/') ? '/ru/' : ('/ru' + location.pathname)}> ru </Link> : 'ru'
}

{(lang === "ru") ? <Link to = {location.pathname.replace('ru/', '')}> eng </Link> : 'eng'}
{false && true}
</div>)
    
}