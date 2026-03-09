import './App.css'
import html from './assets/html.png';
import css from './assets/css.png';
import js from './assets/js.png';
import Course from './course';
function CourseList(){
    const courses = [
        {
            id : 1,
            name : "HTML",
            price : 199,
            image : html,
            rating : 5
        },
        {
            id : 2,
            name : "CSS",
            price : 499,
            image : css,
            rating : 5
        },
        {
            id : 3,
            name : "JS",
            price : 399,
            image : js,
            rating : 4
        }
    ]

    courses.sort((x,y) => y.rating-x.rating)

   // const vfmCourses = courses.filter((course)=>course.rating>4) ,the blw line courses.map change into vfmCourses

    const coursesList = courses.map((course,index)=> 
    <Course key={index} name={course.name} image={course.image} 
    price={course.price} rating={course.rating}/>)

    return(
        <>
            {coursesList} 
        </>
    );
}

export default CourseList