import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import "./index.css";

function App() {
  return (
    <div className="app-container">
      <Sidebar />
      <div className="main-content">
        <Navbar />
        <div className="content">
          <h1>Welcome to Practical 7</h1>
          
        </div>
      </div>
    </div>
  );
}

export default App;
