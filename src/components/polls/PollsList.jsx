import { useState, useEffect } from 'react';
import { account, databases } from '../../appwrite'; // ← your Appwrite config file
import PollItem from './PollItem';
import conf from '../../conf/conf.js';

function PollsList() {
  const [polls, setPolls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [votedPolls, setVotedPolls] = useState({});
  const [user, setUser] = useState(null);

  // ⚙️ Replace with your Appwrite database info
  const DATABASE_ID = conf.appwriteDatabaseId;
  const COLLECTION_ID =conf.appwriteCollectionId; // Your polls collection ID

  // ✅ Load user and polls on mount
  useEffect(() => {
    const fetchUserAndPolls = async () => {
      setLoading(true);
      try {
        // Get logged-in user
        try {
          const userData = await account.get();
          setUser(userData);
        } catch {
          setUser(null);
        }

        // Get polls list
        const response = await databases.listDocuments(DATABASE_ID, COLLECTION_ID);
        const pollsList = response.documents.map((doc) => ({
          id: doc.$id,
          ...doc,
        }));

        // Sort newest first
        const sortedPolls = pollsList.sort((a, b) => b.createdAt - a.createdAt);
        setPolls(sortedPolls);
      } catch (err) {
        setError('Failed to load polls: ' + err.message);
      } finally {
        setLoading(false);
      }

      // Load voted polls from localStorage
      const savedVotes = localStorage.getItem('votedPolls');
      if (savedVotes) {
        setVotedPolls(JSON.parse(savedVotes));
      }
    };

    fetchUserAndPolls();
  }, []);

  // 🗳 Handle voting
  const handleVote = async (pollId, optionIndex) => {
    if (!user) {
      setError('Please log in to vote');
      return;
    }

    if (votedPolls[pollId]) {
      setError('You have already voted on this poll');
      return;
    }

    try {
      const poll = polls.find((p) => p.id === pollId);
      const updatedOptions = [...poll.options];
      updatedOptions[optionIndex].votes += 1;

      // Update poll in Appwrite
      await databases.updateDocument(DATABASE_ID, COLLECTION_ID, pollId, {
        options: updatedOptions,
      });

      // Save voted poll locally
      const updatedVotedPolls = {
        ...votedPolls,
        [pollId]: true,
      };
      setVotedPolls(updatedVotedPolls);
      localStorage.setItem('votedPolls', JSON.stringify(updatedVotedPolls));
      setError('');
    } catch (err) {
      setError('Failed to vote: ' + err.message);
    }
  };

  // 💬 UI States
  if (loading) return <div className="loading">Loading polls...</div>;
  if (error) return <div className="error">{error}</div>;

  if (polls.length === 0) {
    return (
      <div>
        <h2 className="section-title">Available Polls</h2>
        <div className="no-polls">
          <p>No polls available yet. Create one to get started!</p>
          <button onClick={() => (window.location.hash = 'create')}>
            Create Your First Poll
          </button>
        </div>
      </div>
    );
  }

  // ✅ Render all polls
  return (
    <div>
      <h2 className="section-title">Available Polls</h2>
      {polls.map((poll) => (
        <PollItem
          key={poll.id}
          poll={poll}
          votedPolls={votedPolls}
          onVote={handleVote}
        />
      ))}
    </div>
  );
}

export default PollsList;
