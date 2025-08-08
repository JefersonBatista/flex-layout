import Header from "./components/Header";
import Footer from "./components/Footer";
import Images from "./components/Images";
import Posts from "./components/Posts";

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
        <Images />
        <Posts />
      </aside>
      <Footer />
    </div>
  );
}

export default App;
