import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";

import Dashboard from "./pages/Dashboard";
import Subjects from "./pages/Subjects";
import StudySessions from "./pages/StudySessions";
import Habits from "./pages/Habits";
import Analytics from "./pages/Analytics";
import SimpleUserForm from "./components/SimpleUserForm";


function App() {
  return (
    <Router>
      <div className="app-container">
        <Sidebar />

        <div className="main-content">
          <Header />

          <div className="page-content">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/subjects" element={<Subjects />} />
              <Route path="/sessions" element={<StudySessions />} />
              <Route path="/habits" element={<Habits />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route
                path="/simple-form"
                element={
                  <SimpleUserForm onSubmit={(data) => console.log(data)} />
                }
              />
            </Routes>
          </div>
        </div>
      </div>
    </Router>
  );
}

export default App;
