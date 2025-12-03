import Card from "../components/Card";

function Dashboard() {
  return (
    <div>
      <h2 className="page-title">Dashboard Overview</h2>

      <div className="card-grid">
        <Card title="Total Study Hours" value="12h" />
        <Card title="Active Habits" value="4" />
        <Card title="Subjects" value="3" />
        <Card title="Weekly Sessions" value="6" />
      </div>
    </div>
  );
}

export default Dashboard;
