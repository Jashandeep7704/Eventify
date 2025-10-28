import './App.css';
import { useState, useEffect } from 'react';
import { account } from './appwrite'; // ✅ your Appwrite config file
import Auth from './components/auth/Auth';
import CreatePoll from './components/polls/CreatePoll';
import PollsList from './components/polls/PollsList';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('polls');

  useEffect(() => {
    // ✅ Check if user is logged in on page load
    const checkUser = async () => {
      try {
        const currentUser = await account.get();
        setUser(currentUser);
      } catch (error) {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    checkUser();
  }, []);

  const handleLogout = async () => {
    try {
      await account.deleteSession('current'); // ✅ Appwrite logout
      setUser(null);
    } catch (error) {
      console.error('Error signing out: ', error);
    }
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="App">
      <header className="App-header">
        <h1>Eventify</h1>
        <h2>Real-time Polling App</h2>
        {user && (
          <div className="user-info">
            <p>Welcome, {user.email}!</p>
            <button 
              onClick={handleLogout}
              style={{ 
                backgroundColor: 'rgba(255,255,255,0.2)', 
                color: 'white',
                boxShadow: 'none'
              }}
            >
              Logout
            </button>
          </div>
        )}
      </header>

      <main>
        {!user ? (
          <Auth setUser={setUser} />
          ) : (
          <div>
            <div className="tabs">
              <button
                className={activeTab === 'polls' ? 'active' : ''}
                onClick={() => setActiveTab('polls')}
              >
              View Polls
              </button>
              <button
              className={activeTab === 'create' ? 'active' : ''}
              onClick={() => setActiveTab('create')}
              >
              Create Poll
              </button>
            </div>

            <div className="tab-content">
              {activeTab === 'polls' && <PollsList />}
              {activeTab === 'create' && <CreatePoll />}
            </div>
          </div>
        )}
      </main>
      
      <footer style={{ 
        marginTop: '50px', 
        padding: '20px', 
        textAlign: 'center', 
        color: '#999',
        fontSize: '0.9rem',
        borderTop: '1px solid #eee'
      }}>
        <p>Eventify &copy; {new Date().getFullYear()} - Real-time Polling App</p>
      </footer>
    </div>
  );
}

export default App;
