import './navIcon.css'
export default function NavIcon({ setState }) {
    return (
        <div id="navIcon" onClick={() => setState(true)}>
            <div></div>
            <div></div>
            <div></div>
        </div>
    )
}