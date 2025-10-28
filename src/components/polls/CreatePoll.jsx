import { useState, useEffect } from 'react';
import { databases, account, ID } from '../../appwrite'; // import your Appwrite setup
import conf from "../../conf/conf.js"

function CreatePoll() {
  const [title, setTitle] = useState('');
  const [options, setOptions] = useState(['', '']);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [user, setUser] = useState(null);

  // Get the currently logged-in user
  useEffect(() => {
    const getUser = async () => {
      try {
        const userData = await account.get();
        setUser(userData);
      } catch (err) {
        setUser(null);
      }
    };
    getUser();
  }, []);

  const handleOptionChange = (index, value) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };

  const addOption = () => {
    setOptions([...options, '']);
  };

  const removeOption = (index) => {
    if (options.length > 2) {
      const newOptions = [...options];
      newOptions.splice(index, 1);
      setOptions(newOptions);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    if (!title.trim()) { //falsey
      setError('Please enter a poll title');
      return;
    }

    const validOptions = options.filter(opt => opt.trim() !== '');
    if (validOptions.length < 2) {
      setError('Please provide at least two options');
      return;
    }

    try {
      const pollData = {
        title,
        options: validOptions.map(option => ({
          text: option,
          votes: 0
        })),
        createdBy: user?.$id,
        createdAt: new Date().toISOString(),
      };

      // Replace with your actual Database & Collection IDs
      await databases.createDocument(
        conf.appwriteProjectId,
        conf.appwriteCollectionId,
        ID.unique(),
        pollData
      );

      setSuccess(true);
      setTitle('');
      setOptions(['', '']);
    } catch (err) {
      setError(err.message || 'Error creating poll');
    }
  };

  if (!user) {
    return (
      <div className="auth-message" style={{
        textAlign: 'center',
        padding: '30px',
        background: '#272b3f',
        borderRadius: '8px',
        marginTop: '20px',
        color: '#a9aeba'
      }}>
        <p>Please log in to create a poll.</p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="section-title">Create New Poll</h2>
      
      {error && <div className="error">{error}</div>}
      {success && <div className="success">Poll created successfully!</div>}

      <div className="poll-card">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="poll-title">Poll Question:</label>
            <input
              id="poll-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter your question here (e.g., What's your favorite color?)"
            />
          </div>

          <div className="form-group">
            <label>Options:</label>
            {options.map((option, index) => (
              <div key={index} className="option-input">
                <input
                  type="text"
                  value={option}
                  onChange={(e) => handleOptionChange(index, e.target.value)}
                  placeholder={`Option ${index + 1}`}
                />
                {options.length > 2 && (
                  <button 
                    type="button" 
                    onClick={() => removeOption(index)}
                  >
                    Remove
                  </button>
                )}
              </div>
            ))}
            <button 
              type="button" 
              onClick={addOption}
              style={{
                backgroundColor: '#272b3f', 
                color: '#a29bfe', 
                border: '2px solid #6c5ce7',
                marginTop: '15px',
                width: '100%'
              }}
            >
              + Add Option
            </button>
          </div>

          <div style={{ 
            marginTop: '30px', 
            textAlign: 'center',
            borderTop: '1px solid #383d56',
            paddingTop: '20px'
          }}>
            <button type="submit">Create Poll</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreatePoll;
