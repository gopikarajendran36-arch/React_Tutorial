
import './App.css'
import html from './assets/html.png';
import css from './assets/css.png';
import js from './assets/js.png';
import Course from './course';
import CourseList from './CourseList';

function App() {
  //remove all only add <CourseList/> ,bcoz we create courselist.jsx --const course
  //<Course name="HTML" price="$199" image={html} rating={5} show={true}/>
  //<Course name="CSS" price="$499" image={css} rating={5} show={true}/>
  //<Course name="JS" price="$399" image={js} rating={4} show={true}/> use this 3 lines in b/w return statement
  return (
    <>
      <CourseList/>
    </> 
  );
}

export default App
