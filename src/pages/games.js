import * as React from "react"
import Layout from "../components/Layout"
import PostPreview from "../components/PostPreview"
import {prevs} from "../styles/projects.module.css"

import { graphql } from "gatsby"

export default function GamesPage({data, location}){
    const posts = data.allMarkdownRemark.edges
    const previews = posts.map(el => <PostPreview
         icon = {el.node.frontmatter.heroImage}
         title = {el.node.frontmatter.title}
          key={el.node.id}
          slug={el.node.frontmatter.slug}
          page={el.node.frontmatter.page}
          >

             </PostPreview>)
    
    return (
        
        <Layout location = {location} >
          <h1> Games </h1>
            <hr/>

            Tiny browser games, most of which were produced in game jams under time pressure.
            
            <div className={prevs}>
            {previews}
            </div>
        </Layout>
    )
}

export const query = graphql`
query{
    allMarkdownRemark (sort: {frontmatter: { title: DESC}}, filter: {frontmatter: {type: {eq: "game"}, lang: {eq: "eng"}}}) {
    edges {
      node {
      id
        frontmatter{
          title
          slug
          type
          page
          heroImage {
            childImageSharp {
              gatsbyImageData(
                layout: CONSTRAINED
                width: 50
                placeholder: BLURRED
              )
            }
          }
        }
      }
    }
  }
}
`

export const Head = () => <title> games </title>