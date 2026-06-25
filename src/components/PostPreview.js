import * as React from "react"
import { graphql, Link} from "gatsby"
import { GatsbyImage, getImage } from "gatsby-plugin-image"
import {mainBlock, links, content} from "../styles/postPrev.module.css"

export default function PostPreview({slug, title, icon, page, lang}){
    const imageData = getImage(icon)

    return (<div className = {mainBlock}>
        {title}
          <div className = {content}>
         <GatsbyImage image={imageData} alt="f"/>
         
          <div className={links}>
          <Link to= {"/" + slug}> {(lang === "ru") ? "статья" : "post"} </Link>
          <a href = {page}> {(lang === "ru") ? "сайт" : "page"} </a> 
          </div>
          </div>
          </div>
    )
}

export const query = graphql`
  query ($id: String!) {
    markdownRemark(id: { eq: $id }) {
      frontmatter {
        slug
        heroImage {
          childImageSharp {
            gatsbyImageData(
              layout: CONSTRAINED
              width: 1200
              placeholder: BLURRED
            )
          }
        }
      }
    }
  }`