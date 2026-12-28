import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import './NBA-API.css';
import PlaceHolder_Image from '../../assets/Projects/NBA API/placeholder.png';

const NBA_API = () => {
  const navigate = useNavigate();
  const [season, setSeason] = useState('2026-27');
  const [team, setTeam] = useState('Dallas Mavericks');
  const [stat1, setStat1] = useState('Points');
  const [stat2, setStat2] = useState('Rebounds');
  const [imageSrc, setImageSrc] = useState(PlaceHolder_Image);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [chartLabel, setChartLabel] = useState('Example NBA statistics visualization');
  const requestRef = useRef(null);
  const imageUrlRef = useRef(null);

  useEffect(() => () => {
    requestRef.current?.abort();
    if (imageUrlRef.current) URL.revokeObjectURL(imageUrlRef.current);
  }, []);

  const API_URL = 'https://nba-statistics-visualizer.onrender.com/submit';

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (requestRef.current) return;
    const controller = new AbortController();
    requestRef.current = controller;
    let timedOut = false;
    const timeout = setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, 90000);

    setLoading(true);
    setError('');
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ season, team, stat1, stat2 }),
        signal: controller.signal,
      });
      if (!response.ok) throw new Error('The statistics service returned an error.');
      const blob = await response.blob();
      if (!blob.type.startsWith('image/')) throw new Error('The service did not return a chart.');
      if (controller.signal.aborted) return;
      const url = URL.createObjectURL(blob);
      if (imageUrlRef.current) URL.revokeObjectURL(imageUrlRef.current);
      imageUrlRef.current = url;
      setImageSrc(url);
      setChartLabel(`${team}, ${season}: ${stat1} vs. opponent ${stat2}`);
    } catch (err) {
      if (timedOut) {
        setError('The service took too long to respond. Please try again.');
      } else if (!controller.signal.aborted) {
        setError('Could not generate the chart. The service may be unavailable; please try again.');
      }
    } finally {
      clearTimeout(timeout);
      requestRef.current = null;
      if (!controller.signal.aborted || timedOut) setLoading(false);
    }
  };

  return (
    <div className="nba-api-page">
      <main className="nba-api-container">
        <h1>NBA Stat Visualizer</h1>
        <p className="nba-api-description">
          Compare a team’s performance with its opponents across regular-season games.
          The current season updates nightly as box scores become available.
        </p>
        
        <form className="nba-api-form" onSubmit={handleSubmit}>
        <div className="nba-api-dropdown-container">
          <div className="nba-api-dropdown">
            <label htmlFor="season" className="nba-api-label">Season</label>
            <select id="season" className="nba-api-select" value={season} disabled={loading}
              onChange={(event) => setSeason(event.target.value)}>
              <option value="2026-27">2026–27</option>
              <option value="2025-26">2025–26</option>
            </select>
          </div>
          <div className="nba-api-dropdown">
            <label htmlFor="teams" className="nba-api-label">Select NBA Team:</label>
            <select
              id="teams"
              className="nba-api-select"
              value={team}
              disabled={loading}
              onChange={(e) => setTeam(e.target.value)}
            >
              <option value="Atlanta Hawks">Atlanta Hawks</option>
              <option value="Boston Celtics">Boston Celtics</option>
              <option value="Brooklyn Nets">Brooklyn Nets</option>
              <option value="Charlotte Hornets">Charlotte Hornets</option>
              <option value="Chicago Bulls">Chicago Bulls</option>
              <option value="Cleveland Cavaliers">Cleveland Cavaliers</option>
              <option value="Dallas Mavericks">Dallas Mavericks</option>
              <option value="Denver Nuggets">Denver Nuggets</option>
              <option value="Detroit Pistons">Detroit Pistons</option>
              <option value="Golden State Warriors">Golden State Warriors</option>
              <option value="Houston Rockets">Houston Rockets</option>
              <option value="Indiana Pacers">Indiana Pacers</option>
              <option value="LA Clippers">LA Clippers</option>
              <option value="Los Angeles Lakers">Los Angeles Lakers</option>
              <option value="Memphis Grizzlies">Memphis Grizzlies</option>
              <option value="Miami Heat">Miami Heat</option>
              <option value="Milwaukee Bucks">Milwaukee Bucks</option>
              <option value="Minnesota Timberwolves">Minnesota Timberwolves</option>
              <option value="New Orleans Pelicans">New Orleans Pelicans</option>
              <option value="New York Knicks">New York Knicks</option>
              <option value="Oklahoma City Thunder">Oklahoma City Thunder</option>
              <option value="Orlando Magic">Orlando Magic</option>
              <option value="Philadelphia 76ers">Philadelphia 76ers</option>
              <option value="Phoenix Suns">Phoenix Suns</option>
              <option value="Portland Trail Blazers">Portland Trail Blazers</option>
              <option value="Sacramento Kings">Sacramento Kings</option>
              <option value="San Antonio Spurs">San Antonio Spurs</option>
              <option value="Toronto Raptors">Toronto Raptors</option>
              <option value="Utah Jazz">Utah Jazz</option>
              <option value="Washington Wizards">Washington Wizards</option>
            </select>
          </div>

          <div className="nba-api-dropdown">
            <label htmlFor="stat1" className="nba-api-label">Team statistic</label>
            <select
              id="stat1"
              className="nba-api-select"
              value={stat1}
              disabled={loading}
              onChange={(e) => setStat1(e.target.value)}
            >
              <option value="Points">Points</option>
              <option value="Field Goals Made">Field Goals Made</option>
              <option value="Field Goals Attempted">Field Goals Attempted</option>
              <option value="Field Goal Percentage">Field Goal Percentage</option>
              <option value="3 Pointers Made">3 Pointers Made</option>
              <option value="3 Pointers Attempted">3 Pointers Attempted</option>
              <option value="3-Point Percentage">3-Point Percentage</option>
              <option value="Free Throws Made">Free Throws Made</option>
              <option value="Free Throws Attempted">Free Throws Attempted</option>
              <option value="Free Throw Percentage">Free Throw Percentage</option>
              <option value="Offensive Rebounds">Offensive Rebounds</option>
              <option value="Defensive Rebounds">Defensive Rebounds</option>
              <option value="Rebounds">Rebounds</option>
              <option value="Assists">Assists</option>
              <option value="Steals">Steals</option>
              <option value="Blocks">Blocks</option>
              <option value="Turnovers">Turnovers</option>
              <option value="Personal Fouls">Personal Fouls</option>
            </select>
          </div>

          <div className="nba-api-dropdown">
            <label htmlFor="stat2" className="nba-api-label">Opponent statistic</label>
            <select
              id="stat2"
              className="nba-api-select"
              value={stat2}
              disabled={loading}
              onChange={(e) => setStat2(e.target.value)}
            >
              <option value="Points">Points</option>
              <option value="Field Goals Made">Field Goals Made</option>
              <option value="Field Goals Attempted">Field Goals Attempted</option>
              <option value="Field Goal Percentage">Field Goal Percentage</option>
              <option value="3 Pointers Made">3 Pointers Made</option>
              <option value="3 Pointers Attempted">3 Pointers Attempted</option>
              <option value="3-Point Percentage">3-Point Percentage</option>
              <option value="Free Throws Made">Free Throws Made</option>
              <option value="Free Throws Attempted">Free Throws Attempted</option>
              <option value="Free Throw Percentage">Free Throw Percentage</option>
              <option value="Offensive Rebounds">Offensive Rebounds</option>
              <option value="Defensive Rebounds">Defensive Rebounds</option>
              <option value="Rebounds">Rebounds</option>
              <option value="Assists">Assists</option>
              <option value="Steals">Steals</option>
              <option value="Blocks">Blocks</option>
              <option value="Turnovers">Turnovers</option>
              <option value="Personal Fouls">Personal Fouls</option>
            </select>
          </div>
        </div>
        
        <div className="nba-api-button-container">
          <button type="submit" className="btn btn-primary nba-api-submit-btn" disabled={loading}>Submit</button>
          <button type="button" className="btn btn-secondary nba-api-submit-btn" onClick={() => navigate('/')}>Home</button>
        </div>
        </form>
        {error && <p className="nba-api-error" role="alert">{error}</p>}
        <div className="nba-api-image-container" aria-busy={loading}>
          {loading ? (
            <div className="nba-api-loading-container" role="status">
              <span>Generating chart… The service may take a moment to start.</span>
              <div className="nba-api-spinner" aria-hidden="true"></div>
            </div>
          ) : (
            <img src={imageSrc} alt={chartLabel} className="nba-api-placeholder-image" />
          )}
        </div>
      </main>
    </div>
  );
};

export default NBA_API;
