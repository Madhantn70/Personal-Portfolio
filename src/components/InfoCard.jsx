function InfoCard({ title, value, description}) {
    return (
        <div className='info-card'>
            <p>{title}</p>
            <h3>{value}</h3>
            <span>{description}</span>
        </div>
    )
}
export default InfoCard