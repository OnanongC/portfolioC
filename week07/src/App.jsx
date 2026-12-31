import { useState } from 'react'
import LoginForm from './components/LoginForm'
import ReviewList from './components/ReviewList'

function App() {
  // TODO Task 2: declare state for user (starts as null)
  const [user, setUser] = useState(null)

  const handleLogin = (userData) => {
    // TODO Task 2: store userData in state
    setUser(userData);
  }

  const handleLogout = () => {
    // TODO Task 2: reset user state to null
    setUser(null)
  }

  // Both components render here so you can test Task 1 (login) and Task 4 (reviews) independently.
  // TODO Task 2: replace this with conditional rendering — show <LoginForm> when logged out,
  // show the header + <ReviewList> when logged in.
  if (!user) {
  return (
    <div className="app">
      <LoginForm onLogin={handleLogin} />
      </div>
  )
}
  return (
    <div className="app">
        <header className="app-header">
          <span>Signed in as {user.name} || {user.email}</span>
          <button type="button" onClick={handleLogout}>Logout</button>
        </header>
        <ReviewList />   
        </div>
  )
}

export default App
