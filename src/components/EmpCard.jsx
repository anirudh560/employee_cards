function EmpCard(employee)
{
    return(<>
    <div className="cards">
        <div className="emp-card" >
            <img className="emp-avatar" src={employee.avatar} alt={employee.name} />

            <div className="emp-name">{employee.name}</div>

            <div className="emp-info"> {employee.email}</div>
            <div className="emp-info"> {employee.city}, {employee.country}</div>

            <span className={`status ${employee.status}`}>
                 {employee.status.toUpperCase()}
            </span>
            <div>{employee.hobby}</div>

         <div className="skills">
              {employee.skills.map((skill, i) => (
               <span key={i} className="skill">{skill}</span>
              ))}
        </div>
    <div>
         <img src={employee.favoriteFoodPic}></img>
    </div>

</div>
</div>

          
            
            
            
       
    </>
    );
}
export default EmpCard