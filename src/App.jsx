import React, { useState } from "react";

export default function App() {
  const [longUrl, setLongUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  async function shorten() {
    if (!longUrl) {
      alert("Please enter a URL!");
      return;
    }
    try {
      const res = await fetch(`https://api.shrtco.de/v2/shorten?url=${longUrl}`);
      const data = await res.json();
      if (data.ok) {
        setShortUrl(data.result.full_short_link);
        alert("URL Shortened Successfully!");
      } else {
        alert("Error shortening URL");
      }
    } catch (err) {
      alert("Something went wrong!");
    }
  }
  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>URL Shortener</h2>
      <input
        value={longUrl}
        onChange={(e) => setLongUrl(e.target.value)}
        placeholder="Enter URL"
        style={{ padding: "5px", width: "250px" }}/>
      <button onClick={shorten} style={{ marginLeft: "10px", padding: "5px 10px" }}>Short URL</button>
      {shortUrl && (
        <p>Shortened:{" "} <a href={shortUrl} target="_blank">{shortUrl}</a></p>)}
    </div>
  );
}
