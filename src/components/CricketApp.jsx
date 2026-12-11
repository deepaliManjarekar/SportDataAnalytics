import { useEffect, useState } from "react";
import "./CricketApp.css";

function CricketApp() {


    const [players, setPlayers] = useState([]);
    const [loading, setLoading] = useState(true);
    // useEffect(() => {
    //         fetch("/players.json")
    //             .then(response => response.json())
    //             .then(data => setPlayers(data))
    //             .finally(() => setLoading(false));
    //     }, []);

    useEffect(() => {
        async function fetchPlayers() {
            try {
                const response = await fetch("/players.json");
                const data = await response.json();
                setPlayers(data);
            } finally {
                setLoading(false);
            }
        }
        fetchPlayers();
        // fetch("/players.json")
        //     .then(response => response.json())
        //     .then(data => setPlayers(data))
        //     .finally(() => setLoading(false));
    }, []);
        const filteredPlayers = players.filter(player => player.runs > 1000);
        return(
            <>
            <div>{loading && <p>Loading...</p>}</div>
            {!loading && filteredPlayers.length === 0 && <div>No players found</div>}
            {filteredPlayers.map(player => (
                <div className="player-card-container" key={player.id}>
                    <div className="player-card">
                        <h2>Name: {player.name}</h2>
                        <p><span className="label">Role:</span> {player.role}</p>
                        <p><span className="label">Country:</span> {player.country}</p>
                        <p><span className="label"  >Team:</span>   {player.team}</p>    
                        <p><span className="label">Batting Style:</span> {player.battingStyle}</p>
                        <p><span className="label">Bowling Style:</span> {player.bowlingStyle}</p>
                        <p><span className="label">Runs:</span> {player.runs}</p>
                        <Badge>{player.runs > 2000 ? "legend" : ""}</Badge>
                    </div>
                </div>
            ))}
             
            </>
            
        
       
        )
       
    
}

export default CricketApp;
const Badge = ({ children }) => (
            <span className="badge">{children}</span>
             );