import * as React from "react"
import Layout from "../../components/Layout"
import PostPreview from "../../components/PostPreview"
import {prevs} from "../../styles/projects.module.css"

import { graphql} from "gatsby"

export default function GamesPage({data, location}){
    const posts = data.allMarkdownRemark.edges
    const previews = posts.map(el => <PostPreview
         icon = {el.node.frontmatter.heroImage}
         title = {el.node.frontmatter.title}
          key={el.node.id}
          slug={el.node.frontmatter.slug}
          page={el.node.frontmatter.page}
          lang = "ru"
          >

             </PostPreview>)

    
    return (
        
        <Layout lang = "ru" location = {location}>
          <h1> Игры </h1>
            <hr/>

            Небольшие браузерные игры, большинство из которых созданы в короткие сроки в рамках геймджемов.
            <div className={prevs}>
            {previews}
            </div>
        </Layout>
    )
}

export const query = graphql`
query{
    allMarkdownRemark (sort: {frontmatter: { title: DESC}}, filter: {frontmatter: {type: {eq: "game"}, lang: {eq: "ru"}}}) {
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