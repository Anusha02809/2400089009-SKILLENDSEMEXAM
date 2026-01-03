export default function Student() {
  const student = {
    name: "Ravi",
    roll: "123",
    dept: "CSE"
  };

  return (
    <div align="center">
      <img src="/profile.jpg" width="150" />
      <h3>{student.name}</h3>
      <p>{student.roll}</p>
      <p>{student.dept}</p>
    </div>
  );
}
