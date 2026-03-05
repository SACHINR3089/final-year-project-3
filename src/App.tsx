import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import ChatAssistant from './pages/ChatAssistant';
import LawyerFinder from './pages/LawyerFinder';
import LawUpdates from './pages/LawUpdates';
import About from './pages/About';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <Layout>
              <Home />
            </Layout>
          }
        />
        <Route
          path="/chat"
          element={
            <Layout>
              <ChatAssistant />
            </Layout>
          }
        />
        <Route
          path="/lawyers"
          element={
            <Layout>
              <LawyerFinder />
            </Layout>
          }
        />
        <Route
          path="/updates"
          element={
            <Layout>
              <LawUpdates />
            </Layout>
          }
        />
        <Route
          path="/about"
          element={
            <Layout>
              <About />
            </Layout>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
