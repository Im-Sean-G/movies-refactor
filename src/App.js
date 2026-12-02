import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Footer from './Components/Footer';
import Layout from './Components/Layout';
import Nav from './Components/Nav';

function App() {
  return (
    <Router>
      <div
        className="App"
        style={{
          backgroundImage: `url("${process.env.PUBLIC_URL}/assets/movies-background.jpg")`,
        }}
      >
        <Nav />
        <Routes>
          <Route path="/" element={<Layout />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
