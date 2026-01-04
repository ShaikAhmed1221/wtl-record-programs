function App() {
  const header = "Muffakham Jah College of Engineering and Technology";
  const name = "Shaik Ahmed Ali";
  const rollno = "1604-22-733-036";
  const mynav = (
    <div>
      <a href="">Faculty</a>
      <br></br>
      <a href="">Staff</a>
      <br></br>
      <a href="">Students</a>
      <br></br>
    </div>
  );
  const dd = new Date();

  return (
    <div>
      <h1>{header}</h1>
      <h2>Computer Science Engineering Department</h2>

      <h3>Name: {name}</h3>
      <h3>RollNo: {rollno}</h3>

      {mynav}

      <h3>{dd.toDateString()}</h3>

      <GetVision />

      <h2>Mission</h2>
      <p>
        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Totam atque,
        impedit eaque expedita necessitatibus consequuntur optio voluptas iste,
        omnis, excepturi dolorum praesentium nihil. Esse, commodi doloremque
        error nam rerum voluptatibus deserunt neque placeat sed dolore, dicta
        dolores eius fugit nostrum sunt ad maiores ipsam voluptatem, distinctio
        autem atque nulla earum.
      </p>
    </div>
  );
}

function GetVision() {
  return (
    <div>
      <h2>Vision</h2>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed optio
        mollitia enim nihil dicta consequatur incidunt. Optio illo quam
        repellendus unde iste saepe fugit non impedit natus itaque. Quaerat
        dolorum quos quia impedit mollitia a soluta omnis pariatur temporibus
        voluptas porro neque blanditiis, velit consectetur dicta! Quae quisquam
        iusto aperiam?
      </p>
    </div>
  );
}

export default App;
