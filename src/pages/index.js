import * as React from "react"
import { graphql } from "gatsby"
import Layout from "../components/Layout"

export default function IndexPage ({data, location}) {

  return ( <div>
    <Layout location = {location}>
    <div dangerouslySetInnerHTML = {{__html: data.markdownRemark.html}}/>
    
    </Layout>
  </div>  )
}                                                                    

export const query = graphql` 
query{
    markdownRemark(frontmatter: {title: {eq: "about"}}){
    frontmatter{
      title
    }
    html
  }
}

`

export const Head = () => <title>Home Page</title>
