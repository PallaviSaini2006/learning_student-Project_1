
import './App.css'
import StudentCard from "./components/StudentCard"
import StudentComponent from './components/StudentComponent'

const students = [
  {
    name: "Aarav Sharma",
    age: 20,
    course: "B.Tech Computer Science"
  },
  {
    name: "Priya Verma",
    age: 19,
    course: "BCA"
  },
  {
    name: "Rohan Singh",
    age: 21,
    course: "B.Tech Information Technology"
  },
  {
    name: "Ananya Gupta",
    age: 20,
    course: "B.Sc Computer Science"
  },
  {
    name: "Karan Mehta",
    age: 22,
    course: "B.Tech Artificial Intelligence"
  },
  {
    name: "Sneha Kapoor",
    age: 19,
    course: "B.Com"
  },
  {
    name: "Vikram Joshi",
    age: 21,
    course: "BBA"
  },
  {
    name: "Meera Nair",
    age: 20,
    course: "B.Tech Electronics"
  },
  {
    name: "Aditya Rao",
    age: 22,
    course: "B.Tech Mechanical"
  },
  {
    name: "Ishita Malhotra",
    age: 18,
    course: "BA English"
  },
  {
    name: "Rahul Yadav",
    age: 23,
    course: "MCA"
  },
  {
    name: "Neha Choudhary",
    age: 21,
    course: "B.Tech Civil Engineering"
  },
  {
    name: "Arjun Patel",
    age: 20,
    course: "B.Sc Mathematics"
  },
  {
    name: "Simran Kaur",
    age: 19,
    course: "B.Tech Data Science"
  },
  {
    name: "Mohit Kumar",
    age: 22,
    course: "MBA"
  }
];

function App() {


  return (
    <>
      <div className="student-list">
        {students.map((student, index) => (
          <StudentCard 
            key={index} 
            name={student.name} 
            age={student.age} 
            course={student.course} 
          />
        ))}
      </div>

      <StudentComponent
        name="anything" age={25} course="Btech"
      >
        Hello World
      </StudentComponent>
    </>
  )
}

export default App
