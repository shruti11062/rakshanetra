import React from 'react';

import './App.css'

function App() {
 
  return (
  <div className="min-h-screen flex items-center justify-center bg-base-200 px-4">
      <div className="w-full max-w-md p-8 shadow-2xl rounded-xl bg-base-100">
        <h2 className="text-3xl font-bold text-center text-primary mb-6">Cyber Login</h2>

        <form className="space-y-4">
          <div className="form-control">
            <label className="label">
              <span className="label-text">Email</span>
            </label>
            <input type="email" placeholder="email@example.com" className="input input-bordered" required />
          </div>

          <div className="form-control">
            <label className="label">
              <span className="label-text">Password</span>
            </label>
            <input type="password" placeholder="••••••••" className="input input-bordered" required />
          </div>

          <div className="form-control mt-6">
            <button type="submit" className="btn btn-primary w-full">Login</button>
          </div>

          <p className="text-sm text-center mt-2 text-base-content">
            Don’t have an account? <a href="#" className="text-secondary">Register</a>
          </p>
        </form>
      </div>
    </div>
  )
}

export default App
