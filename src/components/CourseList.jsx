
import CourseCard from "./CourseCard";

function CourseList({courses, onRegistration}){

    return(
        <div>
            {courses.map((course) => <CourseCard 
            key={course.id} courseinfo={course} onRegistration={onRegistration} />)}

        </div>
    );
}

export default CourseList