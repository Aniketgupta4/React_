function EmployeeCard(props){

    return(
        <>
        <h2>{props.name}</h2>
        <p>{props.position}</p>
        <p>{props.email}</p>
        </> 
    )

}

export default EmployeeCard;