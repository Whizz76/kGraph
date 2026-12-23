import "./header.css";
import { TypeAnimation } from "react-type-animation";

export default function Header() {
    return (
        <>
            <div id="header">
                <h1 id="appName"> K-Graph </h1>
                <TypeAnimation
                    className="headerText"
                    sequence={
                        [
                            "Develop code-graphs",
                            2000,
                            "Visualize your codebase",
                            2000,
                            "Comprehend codebase deeply",
                            2000,
                        ]
                    }
                    wrapper="p"
                    speed={30}
                    repeat={Infinity}
                />
            </div>
        </>
    )
}