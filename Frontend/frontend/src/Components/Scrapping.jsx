import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Globe,
  Clock,
  History,
  ExternalLink,
  Loader,
  Database
} from "lucide-react";

function Scraping() {
  const navigate = useNavigate();

  const [websiteUrl, setWebsiteUrl] = useState("");
  const [scrapedData, setScrapedData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API_URL = `${import.meta.env.VITE_BACKEND_URL}/api/scrape`;

  const handleScrape = async (e) => {
    e.preventDefault();

    if (!websiteUrl.trim()) {
      setError("Please enter a website URL");
      return;
    }

    setLoading(true);
    setError("");
    setScrapedData(null);

    try {
      const response = await axios.post(`${API_URL}/scrape`, {
        websiteUrl: websiteUrl.trim()
      });

      setScrapedData(response.data.data);
      setWebsiteUrl("");

    } catch (error) {
      setError(
        error.response?.data?.msg || "Unable to scrape website"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
};

  return (
    <div className="scraping-page">

      
      <header className="scraping-header">
        <div className="brand">
          <Globe size={28} />
          <h2>WebScraper</h2>
        </div> 
          <button onClick={handleLogout} className="logout-button">
              Logout
               </button>

        <button
          className="history-button"
          onClick={() => navigate("/history")}
        >
          <History size={18} />
          History
        </button>

       
      </header>

      
      <main className="scraping-main">

        <div className="scraping-hero">
          <div className="hero-tag">
            <Database size={16} />
            Smart Web Scraping
          </div>

          <h1>
            Extract Website Data
            <span> Quickly & Easily</span>
          </h1>

          <p>
            Enter a website URL and let our scraper
            extract useful information for you.
          </p>
        </div>

       
        <form
          className="scraping-form"
          onSubmit={handleScrape}
        >
          <div className="url-input">
            <Globe size={21} />

            <input
              type="url"
              placeholder="Enter website URL (https://example.com)"
              value={websiteUrl}
              onChange={(e) => setWebsiteUrl(e.target.value)}
            />
          </div>

          <button type="submit" disabled={loading}>
            {loading ? (
              <Loader className="loading-icon" size={19} />
            ) : (
              <Search size={19} />
            )}

            {loading ? "Scraping..." : "Start Scraping"}
          </button>
        </form>

        {error && (
          <div className="error-box">
            {error}
          </div>
        )}

        
        {scrapedData && (
          <section className="result-section">

            <div className="result-heading">
              <h2>Scraped Result</h2>
              <span>Successfully Extracted</span>
            </div>

            <div className="result-card">

              {scrapedData.image ? (
                <img
                  src={scrapedData.image}
                  alt={scrapedData.title}
                  className="result-image"
                />
              ) : (
                <div className="result-image no-image">
                  No Image Available
                </div>
              )}

              <div className="result-info">

                <h3>{scrapedData.title}</h3>

                <p className="result-url">
                  {scrapedData.websiteUrl}
                </p>

                <div className="result-details">
                  <div>
                    <span>Price</span>
                    <strong>{scrapedData.price}</strong>
                  </div>

                  <div>
                    <span>Rating</span>
                    <strong>{scrapedData.rating}</strong>
                  </div>
                </div>

                <a
                  href={scrapedData.websiteUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="visit-link"
                >
                  Visit Website
                  <ExternalLink size={16} />
                </a>

              </div>
            </div>

          </section>
        )}

        {!scrapedData && !loading && !error && (
          <div className="scraping-empty">
            <Globe size={45} />
            <h3>Ready to Scrape?</h3>
            <p>Your extracted website information will appear here.</p>
          </div>
        )}

      </main>

      <footer className="scraping-footer">
        <p>© 2026 WebScraper | MERN Stack Application</p>
      </footer>

    </div>
  );
}

export default Scraping;