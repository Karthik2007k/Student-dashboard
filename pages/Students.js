import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Students() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    fetch("/data/students.json")
      .then((res) => res.json())
      .then((data) => setStudents(data));
  }, []);

  return (
    <div>
      <h2>🎓 Students List</h2>

      <div style={{ display: "flex", gap: "10px" }}>
        {students.map((stu) => (
          <div
            key={stu.id}
            style={{
              border: "1px solid black",
              padding: "10px",
              borderRadius: "8px"
            }}
          >
            <h4>{stu.name}</h4>
            <p>Age: {stu.age}</p>
            <Link to={`/students/${stu.id}`}>View Details</Link>
          </div>
        ))}
      </div>
    </div>
  );
}