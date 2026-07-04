import * as React from "react"
import { graphql } from "gatsby";
import Layout from "../components/Layout";

export default function Article({data, params, location}) {

    
    const post = data.markdownRemark

    return(
    <Layout location = {location} lang = {post.frontmatter.lang}>
    
    <div dangerouslySetInnerHTML={{__html: post.html}} />
    </Layout>)
}

export const query = graphql`
query($id: String!) {
    markdownRemark(id: {eq: $id}) {
    html
    frontmatter{
          lang
          title
        }  
    }
}
`

export const Head = ({data}) => <title> {data.markdownRemark.frontmatter.title} </title>