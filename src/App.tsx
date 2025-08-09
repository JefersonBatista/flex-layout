import Header from "./components/Header";
import Footer from "./components/Footer";
import Images from "./components/Images";
import Posts from "./components/Posts";
import Hero from "./components/Hero";
import Sidebar from "./components/Sidebar";
import Content from "./components/Content";
import Extra from "./components/Extra";

import "./App.css";

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <div className="left">
          <Hero />
          <Sidebar />
        </div>
        <div className="right">
          <Content />
          <Extra />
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
