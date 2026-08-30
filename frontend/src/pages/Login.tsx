import { useState } from "react";
import type { FormEvent } from "react";

import { login } from "../services/authService";


const Login = () => {
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");


  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    try {
      setLoading(true);
      setError("");

      console.log("LOGIN DATA:", {
        username,
        password,
      });

      const result = await login({
        username,
        password,
      });

      console.log("LOGIN SUCCESS:", result);

      window.location.href = "/students";

    } catch (error: any) {
      console.error("LOGIN ERROR:", error);

      if (error.response) {
        console.error("STATUS:", error.response.status);
        console.error("DATA:", error.response.data);

        setError(
          error.response.data?.detail ||
          `Login failed (${error.response.status})`
        );

      } else if (error.request) {
        console.error("NO RESPONSE FROM SERVER");

        setError(
          "Cannot connect to Django server."
        );

      } else {
        console.error("ERROR:", error.message);

        setError(error.message);
      }

    } finally {
      setLoading(false);
    }
  };


  return (
    <div>
      <h1>Login</h1>

      <form onSubmit={handleSubmit}>

        <input
          value={username}
          placeholder="Username"
          onChange={(event) =>
            setUsername(event.target.value)
          }
        />

        <br />

        <input
          type="password"
          value={password}
          placeholder="Password"
          onChange={(event) =>
            setPassword(event.target.value)
          }
        />

        <br />

        <button
          type="submit"
          disabled={loading}
        >
          {loading
            ? "Logging in..."
            : "Login"}
        </button>

      </form>

      {error && <p>{error}</p>}
    </div>
  );
};


export default Login;
