
function CourseCard({courseinfo, onRegistration}){
    return(
        <div>
            <p> <strong> Course Name: </strong> {courseinfo.courseName}</p>
            <p> <strong>Lecturer: </strong>{courseinfo.lecturer}</p>
            <p> <strong> Available Seats:</strong> {courseinfo.availableSeats}</p>

            {courseinfo.availableSeats > 0
            ? (<button onClick={() => onRegistration(courseinfo.id)}> Register</button>)
            : (<p>Registration Closed</p>)}




        </div>
    );
}
export default CourseCard