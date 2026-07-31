import { useEffect, useState} from 'react'

import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import CourseList from './components/CourseList'
import CourseCard from './components/CourseCard'

function App() {
  const [courses, setCourse] = useState([
    
    {
      id:1,
      courseName:"React Development",
      lecturer:"Mr Smith",
      availableSeats:20
    },
    {
      
      id:2,
      courseName:"Database Systems",
      lecturer:"Ms Nkosi",
      availableSeats:15
    },
    {
      id:3,
      courseName:"Networking",
      lecturer:"Mr Dlamini",
      availableSeats:10
    },
  ])

  const onRegistration = (id) => {
    setCourse((prevCourses) => prevCourses.map((course) =>
    course.id === id && course.availableSeats > 0
    ? {...course, availableSeats: course.availableSeats -1}
    : course,
  ),
)
  }


  useEffect(() =>{
    console.log("Course registrations updated")
  }, [courses]);

  return (
    <>
    <Header />
    <br />
    <CourseList courses = {courses} onRegistration={onRegistration}/> 
    <br />
    <Footer />


    </>
  )
}

export default App
