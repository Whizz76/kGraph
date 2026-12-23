import InputBox from '../../components/inputBox/inputBox';
import Loader from '../../components/loader/loader';
import GraphPage from '../graphPage/graphPage';
import { colors } from '../../utility/colors';
import { useState } from 'react';
import axios from 'axios';
import { Button } from '../../components/button/button';
import { BACKEND_URL } from '../../utility/backendURL';

export default function NewProject() {
    const [field, setField] = useState({
        msg: { color: colors.errMsgColor, content: "" },
        projectTitle: { header: "Title", type: "text", placeholder: "enter project name", content: "" },
        gitRepoUrl: { header: "Git Repo URL", type: "url", placeholder: "https://github.com/username/repo", content: "" },
        branch: { header: "Branch", type: "text", placeholder: "", content: "" }
        // pat: { header: "PAT (Optional)", type: "password", placeholder: "Only for your private repos", content: "" }
    })
    const [loading, setLoading] = useState(false);
    const [codeGraph, setCodeGraph] = useState({});
    const [showGraph, setShowGraph] = useState(false);
    const [viewMode, setViewMode] = useState(false);

    async function submitProject() {
        setField((prev) => ({
            ...prev,
            msg: { color: colors.errMsgColor, content: "" }
        }))
        if (field.projectTitle.content.length === 0) {
            setField((prev) => ({
                ...prev,
                msg: { ...prev.msg, content: "Title is empty!" }
            }))
            return;
        }
        if (!field.gitRepoUrl.content.includes("https://github.com/")) {
            setField((prev) => ({
                ...prev,
                msg: { ...prev.msg, content: "Invalid URL!" }
            }))
            return;
        }
        if (field.branch.content.length === 0) {
            setField((prev) => ({
                ...prev,
                msg: { ...prev.msg, content: "Branch is empty!" }
            }))
            return;
        }
        try {
            setLoading(true);
            const response = await axios.post(`${BACKEND_URL}/git/requests/add-project`, {
                project_title: field.projectTitle.content,
                github_repo_url: field.gitRepoUrl.content,
                repo_branch: field.branch.content,
            })
            console.log(response);
            if (response.status === 201) {
                console.log("project created successfully");
                setField((prev) => ({
                    ...prev,
                    msg: { content: "Project created successfully!", color: colors.successMsgColor }
                }))
                const {repo, files_parsed, graph_data} = response.data;
                console.log("repo: ", repo);
                console.log("files_parsed: ", files_parsed);
                console.log("graph_data: ", graph_data);
                setCodeGraph({repo, files_parsed, graph_data});
                setViewMode(true);
            }
        }
        catch (err) {
            const errorMsg = err.response?.data?.detail || "An unexpected error ocurred!";
            setField((prev) => ({
                ...prev,
                msg: { content: errorMsg, color: colors.errMsgColor }
            }))
        }
        finally{
            setLoading(false);
        }
    }

    return (
        <div>

            {!showGraph ? (
                <>
                    {loading && <Loader />}
                    <InputBox field={field} setField={setField} header={"New Project"} submitEvent={submitProject} />
                    {viewMode && <Button text="Analyze" onClick={() => setShowGraph(true)} />}
                </>
            ) : (
                <>
                <GraphPage backendResponse={codeGraph} />
                <Button text="Back" onClick={() => setShowGraph(false)} />
                </>
            )}

  
        </div>
    )
}