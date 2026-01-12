import React from "react";

function Form({ isRegistered }) {
  return (
    <form className="form">
      <input type="text" placeholder="Username" />
      <input type="password" placeholder="Password" />
      {isRegistered ? (
        <button type="submit">Login</button>
      ) : (
        <div>
          <input type="password" placeholder="Confirm Password" />
          <button type="submit">Register</button>{" "}
        </div>
      )}
    </form>
  );
}

export default Form;
