import React, { useState } from 'react'
import ReactMarkdown from "react-markdown";


const App = () => {
    const [markdown, setMarkdown] = useState("");
    return (
        <div>
            <textarea name="markdown" onChange={(e)=>setMarkdown(e.target.value)} />
            <textarea name="text" value={<ReactMarkdown>{markdown}</ReactMarkdown>}></textarea>
        </div>
    )
}

export default App
