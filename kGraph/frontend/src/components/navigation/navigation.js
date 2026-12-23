import './navigation.css'
import { Link } from 'react-router-dom';
export default function Navigation({ setState }) {
    return (
        <div id="navigation">
            <div id="crossDiv"><p onClick={() => setState(false)}>X Close</p></div>
            <Link className="navItem" onClick={() => setState(false)} to="/newProject"><p>Create Graph</p></Link>
            <Link className="navItem" onClick={()=> setState(false)} to="/graphPage" ><p>QnA</p></Link>
        </div>
    )
}