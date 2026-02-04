import { useState } from "react";
import "./App.css";

function App() {
  const [page, setPage] = useState("home");

  return (
    <div className="app">

      {/* HOME SCREEN */}
      {page === "home" && (
        <div className="home">
          <h1>My Projects</h1>
          <div className="home-buttons">
            <button onClick={() => setPage("calculator")}>
              Calculator
            </button>
            <button onClick={() => setPage("register")}>
              Registration
            </button>
          </div>
        </div>
      )}

      {/* PROJECT VIEW */}
      {page !== "home" && (
        <>
          <div className="content">
            {page === "calculator" && (
              <iframe
                title="Calculator"
                src="/calculator/index.html"
              />
            )}

            {page === "register" && (
              <iframe
                title="Registration"
                src="/registration/index.html"
              />
            )}
          </div>

          <div className="back-container">
            <button
              className="back-btn"
              onClick={() => setPage("home")}
            >
              ← Back
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default App;
