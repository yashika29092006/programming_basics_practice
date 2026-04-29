import React from 'react'

function Login() {
  return (
    <div>
      <form>
        <div>
          <h2>Login</h2>
          <br></br>
          <input type="text" placeholder="Enter your email"></input>
        </div>
        <div>
          <input type="password" placeholder="enter your password"></input>
        </div>
        <div>
          <button type="sumbit">Login</button>
        </div>
      </form>
    </div>
  );
}

export default Login