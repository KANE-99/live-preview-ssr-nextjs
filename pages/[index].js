import { useState, useEffect } from 'react';
import * as Utils from "@contentstack/utils";
import {Stack} from './api/utils'

function fetchData (contentType, urlPath){
  try{
      if(urlPath){
          let Query = Stack.ContentType(contentType).Query().where("url", `/${urlPath}`);
          return Query.toJSON().find()
          .then(function success(entry) {
              // Utils.jsonToHTML({
              //   entry: entry,
              //   paths: ["modular_blocks.jrte.json_rte"],
              //   renderOption:  {
              //     span: (node, next) => {
              //       return next(node.children);
              //     },
              //   }
              // })
              // Utils.addEditableTags(entry, 'blocks_ve_6405', true)
              return entry;
          }, function error(err) {
            console.log("Error here", err);
          });
      }
      else if(contentType){
          let Query = Stack.ContentType(contentType).Query();
          let entry = Query.toJSON().find();
          return entry;
      }
      else{
        return null
      }
  }
  catch(err){
      console.log(err);
  }
}

export default function Home({ entry }) {
  // const [entry, setEntry] = useState({})
  // useEffect(() => {
  //   const myAsyncFunction = async () => {
  //     let entry = await fetchData("blocks_ve_6405", "bltd0f17bf1f6decda9");
  //     setEntry(entry)
  //   }
  //   myAsyncFunction()
  // }, [entry])
  return (
    <div>
      <h1>Visual Builder Demo</h1>
      <div style={{ paddingBottom: "10px" }}>
        <a href="https://example.com">Out Link</a>
      </div>
      <div style={{ paddingBottom: "50px" }}>
        <a href="/about-us">In Link</a>
      </div>
      <h2 tabIndex="0"></h2>
            <h1>{entry?.title}</h1>

      <pre>
      <code>
        {JSON.stringify(entry || {}, null, 2)}
      </code>
      </pre>
      {/* <div data-cslp={`blocks_ve_6405.bltd0f17bf1f6decda9.en-us.modular_blocks`} style={{border: "1px solid black", margin: "10px", padding: "10px"}}>
        {entry?.modular_blocks?.map((block, index) => (
          <div key={index}>
            <p data-cslp={`blocks_ve_6405.bltd0f17bf1f6decda9.en-us.modular_blocks.${index}`} 
            style={{border: "1px solid red", margin: "10px", padding: "10px"}} 
            dangerouslySetInnerHTML={{__html: block.rte.rich_text_editor }}></p>
          </div>
        ))}
      </div> */}
    </div>
  )
}

export const getServerSideProps = async (context) => {
  // url is the url of the page
  Stack.livePreviewQuery(context.query)
  // console.log("context.query", context)
  // const urlPath = 
  // let entry = await fetchData("page", "")
  // let entry = await fetchData(context.query.content_type_uid, context.query.entry_uid);
  console.log("context.params.index", context.params.index)
  let entry = await fetchData("page", context.params.index);
  console.log("🚀 ~ getServerSideProps ~ entry:", entry)
  return { props: 
    {
      entry: entry?.[0]?.[0] || entry || {}
    }
  }
}