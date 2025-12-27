import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import CreatePoll from './CreatePoll';
import PollList from './PollList';
import Welcome from './Welcome';
import './index.css';

const NavBar = () => {
  const navigate = useNavigate();
  return (
    <nav className="app-navbar">
      <div className="nav-container">
        <div className="nav-logo" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>VoteApp</div>
        <div className="nav-links">
          <Link to="/create" className="nav-link-btn">Create Poll</Link>
          <Link to="/polls" className="nav-link-btn">View Polls</Link>
        </div>
      </div>
    </nav>
  );
};

const CreatePage = () => {
  const navigate = useNavigate();
  const handlePollCreated = () => {
    navigate('/polls');
  };

  return (
    <div className="app-container">
      <header className="page-header">
        <h1>Create a New Poll</h1>
        <p>Ask your question and let the world vote.</p>
      </header>
      <CreatePoll onPollCreated={handlePollCreated} />
    </div>
  );
};

const PollsPage = () => {
  return (
    <div className="app-container">
      <header className="page-header">
        <h1>Active Polls</h1>
        <p>Browse and vote on recent questions.</p>
      </header>
      <PollList />
    </div>
  );
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/*" element={
          <>
            <NavBar />
            <Routes>
              <Route path="/create" element={<CreatePage />} />
              <Route path="/polls" element={<PollsPage />} />
            </Routes>
          </>
        } />
      </Routes>
    </Router>
  );
}

export default App;
