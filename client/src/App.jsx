
import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [apiStatus, setApiStatus] = useState('Checking...')

  useEffect(() => {
    fetch('http://localhost:5000/api/health')
      .then((response) => response.json())
      .then((data) => {
        setApiStatus(data.message)
      })
      .catch(() => {
        setApiStatus('API Disconnected')
      })
  }, [])

  return (
    <div>
      <nav>
        <h2>Nebula Chat</h2>

        <div>
          <a href="/">Home</a>
          <a href="/chats">Chats</a>
          <a href="/profile">Profile</a>
        </div>

        <span className="api-status">
          {apiStatus}
        </span>
      </nav>

      <main>
        <h1>Welcome to Nebula Chat!</h1>
        <p>Your space for real-time conversations.</p>
      </main>
    </div>
  )
}

export default App
