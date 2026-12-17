import EmployeeCard from "./components/EmployeeCard";

function App() {
  return (
    <div>
      <h1>Employee Management Dashboard</h1>

      <EmployeeCard
        name="Rahul Sharma"
        role="Frontend Developer"
        email="rahul@gmail.com"
      />

      <EmployeeCard
        name="Priya Verma"
        role="Backend Developer"
        email="priya@gmail.com"
      />

      <EmployeeCard
        name="Aman Singh"
        role="UI/UX Designer"
        email="aman@gmail.com"
      />

      <EmployeeCard
        name="Neha Gupta"
        role="Project Manager"
        email="neha@gmail.com"
      />

    </div>
  );
}

export default App;