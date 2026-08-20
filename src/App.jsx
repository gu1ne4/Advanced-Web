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

export default function App() {
  const [page, setPage] = useState('home')

  return (
    <div className="app">
      <Header page={page} setPage={setPage} />
      {page === 'home' && <Home setPage={setPage} />}
      {page === 'login' && <LoginActivity />}
      {page === 'bill' && <BillActivity />}
      <footer className="site-footer">
        Made by: Joseph Durano, Ana Marie Lim, Paul Laurence Reyes, and Margaret Anne Hilario.
      </footer>
    </div>
  )
}
