import { useEffect, useState } from "react";
import useFetch from "./useFetch";
import "./CricketApp.css";

function CricketApp() {
  const [selectedCountry, setSelectedCountry] = useState("India");
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(query), 1000);
    return () => clearTimeout(timer);
  }, [query]);

  const handleTabChange = (country) => {
    setSelectedCountry(country);
  };

  const { data, loading, error } = useFetch(
    `/${selectedCountry.toLowerCase()}.json`,
  );
  const players = data ?? [];
  const filteredPlayers = players.filter((player) =>
    player.name.toLowerCase().includes(debouncedQuery.toLowerCase()),
  );

  return (
    <>
      {loading && <p>Loading...</p>}
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button onClick={() => handleTabChange("India")}>India</button>
      <button onClick={() => handleTabChange("Australia")}>Australia</button>
      <h1>Selected Country: {selectedCountry}</h1>

      {error && <div>Failed to load players: {error.message}</div>}
      {!loading && !error && filteredPlayers.length === 0 && (
        <div>No players found</div>
      )}
      {!loading &&
        filteredPlayers.length !== 0 &&
        filteredPlayers.map((player) => (
          <div className="player-card-container" key={player.id}>
            <div className="player-card">
              <h2>Name: {player.name}</h2>
              <p>
                <span className="label">Role:</span> {player.role}
              </p>
              <p>
                <span className="label">Country:</span> {selectedCountry}
              </p>
              <p>
                <span className="label">Team:</span> {player.team}
              </p>
              <p>
                <span className="label">Batting Style:</span>{" "}
                {player.battingStyle}
              </p>
              <p>
                <span className="label">Bowling Style:</span>{" "}
                {player.bowlingStyle}
              </p>
              <p>
                <span className="label">Runs:</span> {player.runs}
              </p>
              <Badge>{player.runs > 2000 ? "legend" : ""}</Badge>
            </div>
          </div>
        ))}
    </>
  );
}

export default CricketApp;
const Badge = ({ children }) => <span className="badge">{children}</span>;
