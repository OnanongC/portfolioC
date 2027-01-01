import { useState } from 'react';
import LoginForm from './components/LoginForm';
import ReviewList from './components/ReviewList';
import Register from './components/Register';

function App() {
  // Task 2: user starts as null (logged out)
  const [user, setUser] = useState(null);
  const [showRegister, setShowRegister] = useState(false);

  // Task 2: store userData in state
  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleRegister = (data) => {
    console.log('Registration successful');
    setShowRegister(false);

    // Log in straight away if the backend returned the user;
    // otherwise the login form is shown
    if (data.user) {
      setUser(data.user);
    }
  };

  // Task 2: clear saved data and reset user to null
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  // Logged out: show login or register
  if (!user) {
    return (
      <div className="app">
        {showRegister ? (
          <Register onSuccess={handleRegister} />
        ) : (
          <LoginForm onLogin={handleLogin} />
        )}

        <button type="button" onClick={() => setShowRegister(!showRegister)}>
          {showRegister
            ? 'Already have an account? Log in'
            : 'Need an account? Register'}
        </button>
      </div>
    );
  }

  // Logged in: show header and reviews
  return (
    <div className="app">
      <header className="app-header">
        <span>Signed in as {user.name || user.email}</span>
        <button type="button" onClick={handleLogout}>Logout</button>
      </header>
      <ReviewList />
    </div>
  );
}

export default App;
