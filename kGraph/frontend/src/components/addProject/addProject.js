import './addProject.css';
import { useState } from 'react';
import axios from "axios";

export default function AddProject() {
    const [showProjectAddBox, setShowProjectAddBox] = useState(false);
    const [projectTitle, setProjectTitle] = useState("");
    const [gitURL, setGitURL] = useState("");
    const [Msg, setMsg] = useState("");
    const errMsgColor = "lightpink";
    const successMsgColor = "lightgreen";
    const [msgColor, setMsgColor] = useState(errMsgColor)

    function setDefaultProject() {
        setGitURL("");
        setProjectTitle("");
        setMsgColor(errMsgColor);
        setMsg("");
    }

    async function createGraph(event) {
        event.preventDefault();
        setMsgColor(errMsgColor)

        if (projectTitle.length === 0) {
            setMsg("Enter a Project Title");
            return;
        }
        if (!gitURL.includes("https://github.com/")) {
            setMsg("Enter A Valid Git Repo URL to begin Graph Creation");
            return;
        }
        setMsg("");
        try {
            const response = await axios.post("http://localhost:8080/add-project", {
                title: projectTitle,
                github_url: gitURL
            })
            console.log(response);
            if (response.status === 201) {
                console.log("project created successfully");
                setMsgColor(successMsgColor)
                setMsg("Project created successfully!")
            }
        }
        catch (err) {
            const errorMsg = err.response?.data?.detail || "An unexpected error ocurred";
            setMsg(errorMsg);
        }
    }
    function clickShow(val) {
        setShowProjectAddBox(val);
        setDefaultProject();
    }
    return (
        <>
            <div id="projectContainer">
                {
                    showProjectAddBox ?
                        (<div id="projectBox">
                            <label id="titleLabel">
                                Add Project Title
                                <input type="text" id="titleInput" maxLength={30} onChange={(e) => setProjectTitle(e.target.value)}
                                    placeholder='Title'></input>
                            </label>
                            <label id="urlLabel">
                                Add Github URL
                                <input id="urlInput" type="url" placeholder="https://github.com/username/repo.git"
                                    onChange={(e) => setGitURL(e.target.value)}
                                ></input>
                            </label>
                            <div className="btnDiv">
                                <button type="button" id="confirmBtn" onClick={createGraph}>Confirm</button>
                                <button type="button" id="cancelBtn" onClick={() => clickShow(false)}>Cancel</button>
                            </div>
                            {Msg.length > 0 && <p id="msg" style={{ color: msgColor }}> {Msg} </p>}
                        </div>) :
                        (<>
                            <h1 id="header"> Add A New Project</h1>
                            <div className="btnDiv">
                                <button type="button" id="addBtn" onClick={() => clickShow(true)}>+</button>
                            </div>
                        </>)
                }
            </div>
        </>
    )
}