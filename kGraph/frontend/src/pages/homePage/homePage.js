import './homePage.css'
import Header from "../../components/header/header"
import InfoCard from "../../components/infoCard/infoCard"
import NavIcon from '../../components/navIcon/navIcon'
import Navigation from '../../components/navigation/navigation'
import { Button } from '../../components/button/button'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function HomePage() {
    const [nav, showNav] = useState(false)
    const navigate = useNavigate();
    return (
        <>
            {
                nav ? <Navigation setState={showNav} /> : <NavIcon setState={showNav} />
            }
            <Header />
            <div id="howItWorks"> How it Works </div>
            <div className="infoCardsContainer">
                <InfoCard header={"Add Github Repo URL"} text={"Add the Github repo URL and branch name"} />
                <InfoCard header={"Create AST"} text={"Parse the necessary code files to create AST"} />
                <InfoCard header={"Visualize Results"} text={"Generate interactive knowledge graphs and display the dependency tree"} />
            </div>
            <p id="gettingStarted"> Getting Started</p>
            <Button text="Create Graph" onClick={() => navigate("/newProject")} />
            <div id="footer">
                <div id="about">
                    <h1>ABOUT</h1>
                    <p> K-Graph is an application that helps you visualize and understand your code. It uses Abstract Syntax Trees (ASTs) to parse your code and generate an interactive knowledge graph. You can explore the dependencies between different parts of your code and understand how they relate to each other. </p>
                </div>
            </div>
        </>
    )
}