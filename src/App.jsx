import { useState } from 'react'
import './App.css'

function Header({ page, setPage }) {
  return (
    <header className="topbar">
      <nav className="nav-wrap">
        <button className="brand" onClick={() => setPage('home')}>
          React Activity Portal
        </button>

        <div className="nav-links">
          <button
            className={page === 'home' ? 'active' : ''}
            onClick={() => setPage('home')}
          >
            Home
          </button>
          <button
            className={page === 'login' ? 'active' : ''}
            onClick={() => setPage('login')}
          >
            Activity 1
          </button>
          <button className={page === 'grades' ? 'active' : ''} onClick={() => setPage('grades')}>
            Activity 2
          </button>
          <button className={page === 'password' ? 'active' : ''} onClick={() => setPage('password')}>
            Activity 3
          </button>
          <button
            className={page === 'bill' ? 'active' : ''}
            onClick={() => setPage('bill')}
          >
            Activity 4
          </button>
        </div>
      </nav>
    </header>
  )
}

function Home({ setPage }) {
  return (
    <main className="home">
      <section className="intro">
        <h1>React Activity Portal</h1>
      </section>

      <section className="activity-grid two-cards">
        <article className="activity-tile">
          <b className="number">1</b>
          <h2>Login Authentication</h2>
          <p>
            Made by: Margaret Hilario
          </p>
          <button
            className="primary tile-button"
            onClick={() => setPage('login')}
          >
            Open Activity
          </button>
        </article>

        <article className="activity-tile">
          <b className="number">2</b>
          <h2>Student Grade Evaluation</h2>
          <p>Made by: Paul Laurence Reyes</p>
          <button className="primary tile-button" onClick={() => setPage('grades')}>
            Open Activity
          </button>
        </article>

        <article className="activity-tile">
          <b className="number">3</b>
          <h2>Password Strength Checker</h2>
          <p>Made by: Ana Marie Lim</p>
          <button className="primary tile-button" onClick={() => setPage('password')}>
            Open Activity
          </button>
        </article>


        <article className="activity-tile">
          <b className="number">4</b>
          <h2>Electricity Bill Calculator</h2>
          <p>Made by: Joseph Durano</p>
          <button
            className="primary tile-button"
            onClick={() => setPage('bill')}
          >
            Open Activity
          </button>
        </article>
      </section>
    </main>
  )
}

function LoginActivity() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [loggedIn, setLoggedIn] = useState(false)

  function handleLogin() {
    if (!username && !password) {
      setMessage('Please enter username and password.')
      return
    }

    if (username === 'admin' && password === '12345') {
      setLoggedIn(true)
      setMessage('')
      return
    }

    setMessage('Invalid username or password.')
  }

  function handleLogout() {
    setUsername('')
    setPassword('')
    setMessage('')
    setLoggedIn(false)
  }

  return (
    <main className="activity-page">
      <section className="form-card">
        <header className="card-head">
          <h1>Login Authentication</h1>
          <p>Activity 1</p>
        </header>

        <div className="card-body">
          {loggedIn ? (
            <div className="login-success">
              <div className="check-icon">✓</div>
              <p className="success-message">Login successful!</p>
              <div className="welcome-box">
                <span>Welcome back,</span>
                <strong>{username}</strong>
              </div>
              <button className="logout-button" onClick={handleLogout}>
                Logout
              </button>
            </div>
          ) : (
            <>
              <label className="field">
                <span>Username</span>
                <input
                  placeholder="Enter username"
                  value={username}
                  onChange={(event) => setUsername(event.target.value)}
                />
              </label>

              <label className="field">
                <span>Password</span>
                <input
                  type="password"
                  placeholder="Enter password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                />
              </label>

              <button className="primary full" onClick={handleLogin}>
                Login
              </button>

              {message && <p className="result error">{message}</p>}
            </>
          )}
        </div>
      </section>
    </main>
  )
}

function BillActivity() {
  const [customerName, setCustomerName] = useState('')
  const [consumption, setConsumption] = useState('')
  const [result, setResult] = useState(null)

  function handleCalculate() {
    const kwh = Number(consumption)

    if (!customerName.trim() || consumption === '' || kwh < 0) {
      setResult({ error: 'Please enter valid customer details.' })
      return
    }

    let rate = 18

    if (kwh <= 100) rate = 10
    else if (kwh <= 200) rate = 12
    else if (kwh <= 300) rate = 15

    const totalBill = kwh * rate

    setResult({
      customerName,
      consumption: kwh,
      rate,
      totalBill,
      highUsage: totalBill >= 5000,
    })
  }

  function handleClear() {
    setCustomerName('')
    setConsumption('')
    setResult(null)
  }

  return (
    <main className="activity-page">
      <section className="form-card">
        <header className="card-head">
          <h1>Electricity Bill Calculator</h1>
          <p>Activity 4</p>
        </header>

        <div className="card-body">
          <label className="field">
            <span>Customer Name</span>
            <input
              placeholder="Enter customer name"
              value={customerName}
              onChange={(event) => setCustomerName(event.target.value)}
            />
          </label>

          <label className="field">
            <span>Electricity Consumption (kWh)</span>
            <input
              type="number"
              min="0"
              placeholder="Enter consumption in kWh"
              value={consumption}
              onChange={(event) => setConsumption(event.target.value)}
            />
          </label>

          <div className="button-row">
            <button className="primary" onClick={handleCalculate}>
              Calculate Bill
            </button>
            <button className="secondary" onClick={handleClear}>
              Clear
            </button>
          </div>

          {result?.error && <p className="result error">{result.error}</p>}

          {result?.totalBill !== undefined && (
            <div className="bill-result">
              <dl>
                <dt>Customer Name</dt>
                <dd>{result.customerName}</dd>
                <dt>Consumption</dt>
                <dd>{result.consumption} kWh</dd>
                <dt>Rate</dt>
                <dd>₱{result.rate} / kWh</dd>
                <dt>Total Bill</dt>
                <dd className="total">
                  ₱{result.totalBill.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </dd>
              </dl>
              <strong className={result.highUsage ? 'high-usage' : 'normal-usage'}>
                {result.highUsage ? 'High Electricity Usage' : 'Normal Electricity Usage'}
              </strong>
            </div>
          )}
        </div>
      </section>
    </main>
  )
}

function GradeActivity() {
  const [studentName, setStudentName] = useState('')
  const [score, setScore] = useState('')
  const [result, setResult] = useState(null)

  function handleEvaluate() {
    if (!studentName.trim()) return setResult({ error: 'Please enter student name.' })
    const numericScore = Number(score)
    if (score === '' || numericScore < 0 || numericScore > 100) return setResult({ error: 'Invalid score.' })

    let remark = 'Failed'
    if (numericScore >= 90) remark = 'Excellent'
    else if (numericScore >= 85) remark = 'Very Good'
    else if (numericScore >= 80) remark = 'Good'
    else if (numericScore >= 75) remark = 'Passed'
    setResult({ studentName, score: numericScore, remark })
  }

  function handleClear() {
    setStudentName('')
    setScore('')
    setResult(null)
  }

  const resultClass = result?.remark?.toLowerCase().replace(' ', '-') || ''

  return <main className="activity-page"><section className="form-card"><header className="card-head"><h1>Student Grade Evaluation</h1><p>Activity 2</p></header><div className="card-body">
    <label className="field"><span>Student Name</span><input placeholder="Enter student name" value={studentName} onChange={(event) => setStudentName(event.target.value)} /></label>
    <label className="field"><span>Score</span><input type="number" placeholder="Enter score (0-100)" value={score} onChange={(event) => setScore(event.target.value)} /></label>
    <div className="button-row"><button className="primary" onClick={handleEvaluate}>Evaluate</button><button className="secondary" onClick={handleClear}>Clear</button></div>
    {result?.error && <p className="result error">{result.error}</p>}
    {result?.remark && <div className={`grade-result ${resultClass}`}><span>Student Name</span><strong>{result.studentName}</strong><span>Score</span><strong>{result.score}</strong><span>Remarks</span><b>{result.remark}</b></div>}
  </div></section></main>
}

function PasswordActivity() {
  const [password, setPassword] = useState('')
  const [result, setResult] = useState(null)

  function handleCheck() {
    if (!password) return setResult({ error: 'Please enter a password.' })
    if (password.length >= 10) setResult({ status: 'Strong', message: 'You can use this password.' })
    else if (password.length >= 6) setResult({ status: 'Medium', message: 'Consider creating a longer password.' })
    else setResult({ status: 'Weak', message: 'Please create a stronger password.' })
  }

  function handleClear() {
    setPassword('')
    setResult(null)
  }

  return <main className="activity-page"><section className="form-card"><header className="card-head"><h1>Password Strength Checker</h1><p>Activity 3</p></header><div className="card-body">
    <label className="field"><span>Password</span><input type="password" placeholder="Enter password" value={password} onChange={(event) => setPassword(event.target.value)} /></label>
    <p className="counter">Character count: {password.length}</p>
    <div className="button-row"><button className="primary" onClick={handleCheck}>Check Password</button><button className="secondary" onClick={handleClear}>Clear</button></div>
    {result?.error && <p className="result error">{result.error}</p>}
    {result?.status && <div className={`password-result ${result.status.toLowerCase()}`}><strong>Password Status: {result.status}</strong><p>{result.message}</p></div>}
  </div></section></main>
}

export default function App() {
  const [page, setPage] = useState('home')

  return (
    <div className="app">
      <Header page={page} setPage={setPage} />
      {page === 'home' && <Home setPage={setPage} />}
      {page === 'login' && <LoginActivity />}
      {page === 'grades' && <GradeActivity />}
      {page === 'password' && <PasswordActivity />}
      {page === 'bill' && <BillActivity />}
      <footer className="site-footer">
        Made by: Joseph Durano, Ana Marie Lim, Paul Laurence Reyes, and Margaret Anne Hilario.
      </footer>
    </div>
  )
}
