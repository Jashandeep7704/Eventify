import { useEffect, useState } from 'react';
import { account } from '../../appwrite'; // your Appwrite client setup

function PollItem({ poll, votedPolls, onVote }) {
  const [user, setUser] = useState(null);
  const [error, setError] = useState('');

  // Fetch the logged-in user from Appwrite
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const userData = await account.get();
        setUser(userData);
      } catch (err) {
        setUser(null); // no user logged in
      }
    };
    fetchUser();
  }, []);

  const handleVote = async (optionIndex) => {
    if (!user) {
      setError('Please log in to vote');
      return;
    }

    if (votedPolls[poll.id]) {
      setError('You have already voted on this poll');
      return;
    }

    onVote(poll.id, optionIndex);
    setError('');
  };

  const totalVotes = poll.options.reduce((sum, option) => sum + option.votes, 0);
  const maxVotes = Math.max(...poll.options.map((o) => o.votes));
  const hasVoted = votedPolls[poll.id];

  return (
    <div className="poll-card">
      <h3>{poll.title}</h3>
      {error && <div className="error">{error}</div>}

      <div className="options">
        {poll.options.map((option, index) => {
          const percentage = totalVotes > 0 ? Math.round((option.votes / totalVotes) * 100) : 0;
          const isWinning = option.votes > 0 && option.votes === maxVotes;

          return (
            <div
              key={index}
              className="option"
              style={
                isWinning && totalVotes > 0
                  ? {
                      borderColor: '#6c5ce7',
                    }
                  : {}
              }
            >
              <div className="option-content">
                <div className="option-text">{option.text}</div>
                <div className="vote-info">
                  <span className="vote-count">Votes: {option.votes}</span>
                  <span className="vote-percentage">({percentage}%)</span>
                </div>

                <div className="progress-bar">
                  <div style={{ width: `${percentage}%` }}></div>
                </div>
              </div>

              {user && !hasVoted && (
                <button
                  className="vote-button"
                  onClick={() => handleVote(index)}
                >
                  Vote
                </button>
              )}

              {hasVoted && option.votes === maxVotes && (
                <div className="voted-indicator">✓</div>
              )}
            </div>
          );
        })}
      </div>

      <div
        className="poll-footer"
        style={{
          marginTop: '15px',
          padding: '12px 0 0',
          fontSize: '0.85rem',
          color: '#8083A3',
          textAlign: 'right',
          borderTop: '1px solid #383d56',
        }}
      >
        Total votes: {totalVotes}
        {hasVoted && (
          <span
            style={{
              marginLeft: '10px',
              background: 'rgba(108, 92, 231, 0.15)',
              padding: '3px 8px',
              borderRadius: '8px',
              fontSize: '0.75rem',
              color: '#a29bfe',
            }}
          >
            You voted
          </span>
        )}
      </div>
    </div>
  );
}

export default PollItem;
