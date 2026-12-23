import './infoCard.css'
export default function InfoCard({ header, text }) {
    return (
        <div className="infoCard">
            <h1 className="cardHeader">{header}</h1>
            <p className="cardText">{text}</p>
        </div>
    )
}