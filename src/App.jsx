import React from 'react'
import Introduction from './components/Introduction'
import Journey from './components/Journey'
import FutureGoals from './components/FutureGoals'
import './App.css'

function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>My Story</h1>
      </header>
      <main className="story-container">
        <Introduction />
        <Journey />
        <FutureGoals />
      </main>
      <footer className="app-footer">
        <p>© 2026 Dhana's Story</p>
      </footer>
    </div>
  )
}

export default App
