import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Globe,
  Trash2,
  ExternalLink,
  Database,
  RefreshCw
} from "lucide-react";

function History() {
  const navigate = useNavigate();

  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const API_URL = `${import.meta.env.VITE_BACKEND_URL}/api/scrape`;

  const fetchHistory = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(`${API_URL}/history`);

      setHistory(response.data.data || []);

    } catch (error) {
      setError("Unable to fetch scraping history");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

 
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this record?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(`${API_URL}/${id}`);

      setHistory((prev) =>
        prev.filter((item) => item._id !== id)
      );

    } catch (error) {
      alert("Unable to delete record");
    }
  };

  return (
    <div className="history-page">

     
      <header className="history-header">

        <div className="brand">
          <Globe size={28} />
          <h2>WebScraper</h2>
        </div>

        <button
          className="back-button"
          onClick={() => navigate("/scraping")}
        >
          <ArrowLeft size={18} />
          Back to Scraping
        </button>

      </header>

      <main className="history-main">

        
        <div className="history-title">
          <div className="history-title-icon">
            <Database size={25} />
          </div>

          <div>
            <h1>Scraping History</h1>
            <p>Manage all your previously scraped website records.</p>
          </div>
        </div>

       
        <div className="history-summary">
          <div>
            <span>Total Saved Records</span>
            <h2>{history.length}</h2>
          </div>

          <Database size={35} />
        </div>

       
        <div className="history-content">

          <div className="history-content-heading">
            <h2>Previous Records</h2>

            <button
              className="refresh-button"
              onClick={fetchHistory}
            >
              <RefreshCw size={16} />
              Refresh
            </button>
          </div>

          {loading ? (

            <div className="history-message">
              Loading history...
            </div>

          ) : error ? (

            <div className="history-message error-box">
              {error}
            </div>

          ) : history.length === 0 ? (

            <div className="history-message empty-history">
              <Database size={45} />
              <h3>No History Found</h3>
              <p>Your scraped records will appear here.</p>

              <button
                onClick={() => navigate("/scraping")}
              >
                Start Scraping
              </button>
            </div>

          ) : (

            <div className="history-grid">

              {history.map((item) => (

                <div className="history-card" key={item._id}>

                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.title}
                    />
                  ) : (
                    <div className="history-no-image">
                      No Image Available
                    </div>
                  )}

                  <div className="history-card-info">

                    <h3>{item.title}</h3>

                    <p className="history-url">
                      {item.websiteUrl}
                    </p>

                    <div className="history-details">
                      <span>Price: {item.price}</span>
                      <span>Rating: {item.rating}</span>
                    </div>

                    <small>
                      Scraped on:{" "}
                      {item.scrapedAt
                        ? new Date(item.scrapedAt).toLocaleString()
                        : "Date unavailable"}
                    </small>

                    <div className="history-actions">

                      <a
                        href={item.websiteUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Visit Website
                        <ExternalLink size={15} />
                      </a>

                      <button
                        className="delete-button"
                        onClick={() => handleDelete(item._id)}
                      >
                        <Trash2 size={17} />
                        Delete
                      </button>

                    </div>

                  </div>
                </div>

              ))}

            </div>

          )}

        </div>

      </main>

      <footer className="history-footer">
        © 2026 WebScraper | MERN Stack Application
      </footer>

    </div>
  );
}

export default History;