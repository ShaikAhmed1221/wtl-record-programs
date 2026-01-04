import React, { Component } from "react";

class App extends Component {
  state = {
    students: [],
    imarks: [],
    emarks: [],
  };

  componentDidMount() {
    fetch("http://localhost:8080/students")
      .then((res) => res.json())
      .then((data) => this.setState({ students: data }));
  }

  getImarks = () => {
    fetch("http://localhost:8080/imarks")
      .then((res) => res.json())
      .then((data) => this.setState({ imarks: data }));
  };

  getEmarks = () => {
    fetch("http://localhost:8080/emarks")
      .then((res) => res.json())
      .then((data) => this.setState({ emarks: data }));
  };

  render() {
    return (
      <div className="App">
        <h1>Students Data</h1>

        <button onClick={this.getImarks}>Display Internal Marks</button>
        <button onClick={this.getEmarks}>Display External Marks</button>

        <table border="1" align="center">
          <tr>
            <th>Name</th>
            <th>Internal Marks</th>
            <th>External Marks</th>
          </tr>
          <tr>
            <td>
              {this.state.students.map((s) => (
                <div key={s.id}>{s.name}</div>
              ))}
            </td>
            <td>
              {this.state.imarks.map((m) => (
                <div key={m.id}>{m.marks}</div>
              ))}
            </td>
            <td>
              {this.state.emarks.map((m) => (
                <div key={m.id}>{m.marks}</div>
              ))}
            </td>
          </tr>
        </table>
      </div>
    );
  }
}

export default App;
