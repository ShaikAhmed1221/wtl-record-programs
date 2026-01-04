function App() {
  return (
    <div>
      <GetUsers name="John Doe" id="12345" />
      <GetUsers name="Jane Smith" id="67890" />
      <MyForm />
      <StudentsData />
      <EventDemo />
    </div>
  );
}

function GetUsers(props) {
  return (
    <div>
      <p>{props.name}</p>
      <p>{props.id}</p>
    </div>
  );
}

function MyForm() {
  return (
    <div>
      <form action="">
        Name: <input type="text" />
        <br />
        <br />
        Email: <input type="email" />
        <br />
        <br />
        Password: <input type="password" />
        <br />
        <br />
        <input type="submit" value="Submit" />
        <input type="reset" value="Reset" />
      </form>
    </div>
  );
}

function StudentsData() {
  const students = [
    { name: "Ahmed", age: 20, grade: "A" },
    { name: "Sara", age: 22, grade: "B" },
    { name: "Lina", age: 21, grade: "A-" },
    { name: "Khalid", age: 19, grade: "A+" },
  ];
  return (
    <div>
      <h1>Student List</h1>
      <ul>
        {students.map((student, index) => (
          <li key={index}>
            Name: {student.name}, Age: {student.age}, Grade: {student.grade}
          </li>
        ))}
      </ul>
    </div>
  );
}

function EventDemo() {
  var display = () => {
    alert("Button Clicked");
  };
  return (
    <div>
      <button onClick={display}>Click Me</button>
    </div>
  );
}

export default App;
  