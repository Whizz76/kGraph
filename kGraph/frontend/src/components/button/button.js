import './button.css';

export function Button({text, onClick}){
    return(
        <button type="button" className="customButton" onClick={onClick}>{text}</button>
    )
}