import { useState , useEffect } from 'react'
import "prismjs/themes/prism-tomorrow.css"
import Editor from "react-simple-code-editor"
import prism from "prismjs"
import axios from 'axios'
import Markdown from "react-markdown"

import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [code ,setCode] = useState(`function sum(){
    return 1+1}`)

const [review , setReview] = useState('')

useEffect(()=>{

  prism.highlightAll()
})

async function reviewCode(){
 const response= await axios.post("http://localhost:3000/ai/get-review",{code})
setReview( response.data)
}
  return (
<>
<main>
   <div id='left'>
    <div id='code'>
  <Editor
  value={code}
  onValueChange={code=> setCode(code)}
  highlight={code=>prism.highlight(code , prism.languages.javascript,"javascript")}
  padding={10}
  style={{
    fontSize :16,
    fontFamily: '"Fira code" , "Fira Mono" , monospace',
    border :"1px solid #ddd",
    borderRadius: "5px",
    height: "100%",
    width :"100%"
  }}
  />

    </div>
    <div id='review' onClick={reviewCode}>Review</div>
   </div>
   <div id='right' ><Markdown>{review}</Markdown></div>
</main>
</>
  )
}

export default App
