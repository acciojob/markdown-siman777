import React, { useState } from "react";
import ReactMarkdown from "react-markdown";

const App = () => {
    const [markdown, setMarkdown] = useState("");

    return (
        <div style={{ display: "flex" }}>

            <textarea
                value={markdown}
                onChange={(e) => setMarkdown(e.target.value)}
                style={{ width: "50%" }}
            />

            <div style={{ width: "50%" }}>
                <ReactMarkdown>{markdown}</ReactMarkdown>
            </div>

        </div>
    );
};

export default App;