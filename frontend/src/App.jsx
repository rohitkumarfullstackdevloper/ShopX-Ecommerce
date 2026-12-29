import { useEffect, useState } from "react";

import api from "./services/api";

function App() {
  const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAPI = async () => {
      try {
        const response = await api.get("/health/");

        setMessage(response.data.message);
      } catch (err) {
        setError("Backend connection failed!");

        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchAPI();
  }, []);

  return (
    <div className="container py-5 text-center">
      <h1 className="fw-bold">ShopX E-commerce</h1>

      <p className="text-secondary">React + Django + MySQL</p>

      {loading && <p>Connecting to backend...</p>}

      {!loading && message && (
        <div className="alert alert-success">{message}</div>
      )}

      {error && <div className="alert alert-danger">{error}</div>}
    </div>
  );
}

export default App;
