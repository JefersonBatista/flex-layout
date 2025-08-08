import Header from "./components/Header";

import "./App.css";

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <div className="left">
          <div className="hero" />
          <div className="sidebar" />
        </div>
        <div className="right">
          <div className="content" />
          <div className="extra" />
        </div>
      </main>
      <aside>
        <div className="images" />
        <div className="posts" />
      </aside>
      <footer />
    </div>
  );
}

export default App;
