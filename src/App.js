import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Container1 from './components/Container1';
import Container2 from './components/Container2';
import Container3 from './components/Container3';
import Container4 from './components/Container4';
import Container5 from './components/Container5';
import Container6 from './components/Container6';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import './styles/main.scss';

function App() {
  const [containers, setContainers] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    fetch(process.env.PUBLIC_URL + '/content.json')
      .then((res) => res.json())
      .then((data) => setContainers(data.containers))
      .catch((err) => console.error("Error loading JSON:", err));
  }, []);

  if (containers.length === 0) {
    return <p className="text-center mt-5">Loading content...</p>;
  }

  return (
    <>
      <Header toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
      <div className="container-fluid">
        <div className="row">
          <div className="col-lg-3">
            <Sidebar show={sidebarOpen} />
          </div>
          <div className="col-lg-9">
            <Container1 content={containers[0]} />
            <Container2 content={containers[1]} />
            <Container3 content={containers[2]} />
            <Container4 content={containers[3]} />
            <Container5 content={containers[4]} />
            <Container6 content={containers[5]} />
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
