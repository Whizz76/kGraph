import './linkItem.css';
import { Link } from 'react-router-dom';

export default function LinkItem({ text, to }) {
    return (
        <Link className="linkItem" to={to}>
            {text}
        </Link>
    )
}