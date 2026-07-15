
const StudentCard = ({ name, age, course, id }) => {
    return (
        <div>
            <h1>Student Details</h1>
            <p><strong>Name:</strong> {name}</p>
            <p><strong>Age:</strong> {age}</p>
            <p><strong>Course:</strong> {course}</p>
            <p><strong>Id:</strong> {id}</p>
        </div>
    )
}

export default StudentCard