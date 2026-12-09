
import React, { useEffect, useMemo, useState } from "react";
import "./App.css";

const SPORTS = [
  "Cricket",
  "Football",
  "Basketball",
  "Tennis",
  "Badminton",
  "Volleyball",
  "Kabaddi",
  "Hockey",
];

const USERS = {
  admin: {
    email: "admin@gmail.com",
    password: "admin123",
    role: "Admin",
    name: "Sportify Admin",
  },
  player: {
    email: "player@gmail.com",
    password: "player123",
    role: "Player",
    name: "Arjun Kumar",
  },
  viewer: {
    email: "viewer@gmail.com",
    password: "viewer123",
    role: "Viewer",
    name: "Sports Fan",
  },
};

const PLAYER_DETAILS = [
  {
    id: 1,
    name: "mohammed sameer",
    jersey: "07",
    sport: "Cricket",
    team: "Chennai Kings",
    position: "All-Rounder",
    age: 21,
    nationality: "Indian",
    phone: "+91 98765 43210",
    email: "arjun@sportify.com",
    status: "Active",
    matches: 8,
    wins: 5,
    points: 12,
    goals: 0,
    assists: 0,
    achievements: ["Sportify Championship 2026", "Best All-Rounder"]
  },
  {
    id: 2,
    name: "kiran",
    jersey: "10",
    sport: "Football",
    team: "Chennai FC",
    position: "Forward",
    age: 23,
    nationality: "Indian",
    phone: "+91 98765 43211",
    email: "rahul@sportify.com",
    status: "Active",
    matches: 11,
    wins: 7,
    points: 21,
    goals: 9,
    assists: 4,
    achievements: ["Top Scorer", "City Football Cup"]
  },
  {
    id: 3,
    name: "saran",
    jersey: "23",
    sport: "Basketball",
    team: "Tamil Titans",
    position: "Point Guard",
    age: 22,
    nationality: "Indian",
    phone: "+91 98765 43212",
    email: "vikram@sportify.com",
    status: "Active",
    matches: 10,
    wins: 6,
    points: 18,
    goals: 142,
    assists: 36,
    achievements: ["National Hoops League", "MVP — Matchday 4"]
  }
];

const DEFAULT_TOURNAMENTS = [
  { id: 1, name: "Sportify Championship", sport: "Cricket", status: "ACTIVE" },
  { id: 2, name: "City Football Cup", sport: "Football", status: "ACTIVE" },
  { id: 3, name: "National Hoops League", sport: "Basketball", status: "ACTIVE" },
];

function loadPlayers() {
  try {
    const saved = localStorage.getItem("sportify_players");
    return saved ? JSON.parse(saved) : PLAYER_DETAILS;
  } catch {
    return PLAYER_DETAILS;
  }
}

function loadTournaments() {
  try {
    const saved = localStorage.getItem("sportify_tournaments");
    return saved ? JSON.parse(saved).map((t) => ({ ...t, playerIds: t.playerIds || [] })) : DEFAULT_TOURNAMENTS.map((t) => ({ ...t, playerIds: [] }));
  } catch {
    return DEFAULT_TOURNAMENTS;
  }
}

const DEFAULT_MATCHES = [
  {
    id: 1,
    sport: "Cricket",
    tournament: "Sportify Championship",
    home: "Chennai Kings",
    away: "Mumbai Strikers",
    homeScore: 82,
    awayScore: 76,
    status: "LIVE",
    period: "10.4 overs",
    venue: "Sportify Arena",
    events: [
      "10.4 — FOUR! Chennai Kings",
      "10.3 — 1 run",
      "10.2 — WICKET!",
      "10.1 — 2 runs",
    ],
  },
  {
    id: 2,
    sport: "Football",
    tournament: "City Football Cup",
    home: "Chennai FC",
    away: "Bengaluru United",
    homeScore: 2,
    awayScore: 1,
    status: "LIVE",
    period: "72:14",
    venue: "Main Stadium",
    events: [
      "72' — Great save",
      "68' — Yellow card",
      "61' — GOAL Chennai FC",
    ],
  },
  {
    id: 3,
    sport: "Basketball",
    tournament: "National Hoops League",
    home: "Tamil Titans",
    away: "Delhi Warriors",
    homeScore: 64,
    awayScore: 61,
    status: "LIVE",
    period: "Q3 • 04:32",
    venue: "Indoor Arena",
    events: [
      "04:32 — +2 Tamil Titans",
      "05:01 — +3 Delhi Warriors",
    ],
  },
];

function loadMatches() {
  try {
    const saved = localStorage.getItem("sportify_matches");

    if (saved) {
      return JSON.parse(saved).map((m) => ({ ...m, homePlayerIds: m.homePlayerIds || [], awayPlayerIds: m.awayPlayerIds || [] }));
    }

    return DEFAULT_MATCHES.map((m) => ({ ...m, homePlayerIds: [], awayPlayerIds: [] }));
  } catch {
    return DEFAULT_MATCHES;
  }
}

function App() {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("sportify_user")) || null;
    } catch {
      return null;
    }
  });

  const [page, setPage] = useState("home");
  const [matches, setMatches] = useState(loadMatches);
  const [players, setPlayers] = useState(loadPlayers);
  const [tournaments, setTournaments] = useState(loadTournaments);
  const [selectedMatch, setSelectedMatch] = useState(null);
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  const [toast, setToast] = useState("");

  useEffect(() => {
    localStorage.setItem("sportify_matches", JSON.stringify(matches));
  }, [matches]);

  useEffect(() => {
    localStorage.setItem("sportify_players", JSON.stringify(players));
  }, [players]);

  useEffect(() => {
    localStorage.setItem("sportify_tournaments", JSON.stringify(tournaments));
  }, [tournaments]);

  useEffect(() => {
    if (user) {
      localStorage.setItem("sportify_user", JSON.stringify(user));
    } else {
      localStorage.removeItem("sportify_user");
    }
  }, [user]);

  useEffect(() => {
    if (!toast) return;

    const timer = setTimeout(() => {
      setToast("");
    }, 2500);

    return () => clearTimeout(timer);
  }, [toast]);

  function notify(message) {
    setToast(message);
  }

  function login(account) {
    setUser(account);
    setPage("home");
    notify(`Welcome to Sportify, ${account.name}`);
  }

  function logout() {
    setUser(null);
    setSelectedMatch(null);
    setPage("home");
  }

  function updateScore(id, team, amount, event) {
    setMatches((current) =>
      current.map((match) => {
        if (match.id !== id) return match;

        const scoreKey =
          team === "home" ? "homeScore" : "awayScore";

        return {
          ...match,
          [scoreKey]: Math.max(0, match[scoreKey] + amount),
          events: [event, ...match.events].slice(0, 20),
        };
      })
    );

    notify("Live score updated");
  }

  function addEvent(id, event) {
    setMatches((current) =>
      current.map((match) =>
        match.id === id
          ? {
              ...match,
              events: [event, ...match.events].slice(0, 20),
            }
          : match
      )
    );

    notify("Match event recorded");
  }

  function startMatch(id) {
    setMatches((current) =>
      current.map((match) =>
        match.id === id
          ? {
              ...match,
              status: "LIVE",
              period:
                match.sport === "Cricket"
                  ? "0.0 overs"
                  : match.sport === "Football"
                  ? "00:00"
                  : "Q1 • 10:00",
              events: ["🔴 MATCH STARTED", ...match.events],
            }
          : match
      )
    );

    notify("Match is LIVE");
  }

  function finishMatch(id) {
    setMatches((current) =>
      current.map((match) =>
        match.id === id
          ? {
              ...match,
              status: "FINISHED",
              period: "FULL TIME",
              events: ["🏁 MATCH FINISHED", ...match.events],
            }
          : match
      )
    );

    setSelectedMatch(null);
    notify("Match finished successfully");
  }

  function createMatch(data) {
    const match = {
      id: Date.now(),
      ...data,
      homePlayerIds: data.homePlayerIds || [],
      awayPlayerIds: data.awayPlayerIds || [],
      homeScore: 0,
      awayScore: 0,
      status: "SCHEDULED",
      period: "Not started",
      events: [],
    };

    setMatches((current) => [match, ...current]);

    setTournaments((current) => {
      if (current.some((tournament) => tournament.name.toLowerCase() === data.tournament.trim().toLowerCase())) {
        return current;
      }
      return [
        { id: Date.now() + 1, name: data.tournament.trim(), sport: data.sport, status: "UPCOMING" },
        ...current,
      ];
    });

    notify("Match created successfully");
    setPage("matches");
  }

  function addPlayer(data) {
    const newPlayer = {
      ...data,
      id: Date.now(),
      matches: 0,
      wins: 0,
      points: 0,
      goals: 0,
      assists: 0,
      status: "Active",
      achievements: [],
    };

    setPlayers((current) => [newPlayer, ...current]);
    notify(`${data.name} added successfully`);
  }

  function deletePlayer(id) {
    setPlayers((current) => current.filter((player) => player.id !== id));
    setSelectedPlayer(null);
    notify("Player removed successfully");
  }

  function updateTournamentPlayers(tournamentId, playerIds) {
    setTournaments((current) =>
      current.map((tournament) =>
        tournament.id === tournamentId
          ? { ...tournament, playerIds }
          : tournament
      )
    );
    notify("Tournament players updated");
  }

  function createTournament(data) {
    const name = String(data.name || "").trim();

    if (!name) {
      notify("Tournament name is required");
      return false;
    }

    const exists = tournaments.some(
      (tournament) =>
        tournament.name.trim().toLowerCase() ===
        name.toLowerCase()
    );

    if (exists) {
      notify("Tournament already exists");
      return false;
    }

    const tournament = {
      id: Date.now(),
      name,
      sport: data.sport || "Cricket",
      status: "UPCOMING",
      playerIds: Array.isArray(data.playerIds)
        ? data.playerIds
        : [],
    };

    setTournaments((current) => [
      tournament,
      ...current,
    ]);

    notify("Tournament created successfully");

    return tournament;
  }

  function deleteMatch(id) {
    setMatches((current) =>
      current.filter((match) => match.id !== id)
    );

    setSelectedMatch(null);
    notify("Match deleted");
  }

  if (!user) {
    return <LoginScreen onLogin={login} />;
  }

  return (
    <div className="app">
      <Navbar
        user={user}
        page={page}
        setPage={setPage}
        logout={logout}
      />

      {page === "home" && (
        <Home
          user={user}
          matches={matches}
          setPage={setPage}
          openMatch={setSelectedMatch}
        />
      )}

      {page === "live" && (
        <LivePage
          matches={matches}
          openMatch={setSelectedMatch}
        />
      )}

      {page === "matches" && (
        <MatchesPage
          matches={matches}
          user={user}
          openMatch={setSelectedMatch}
          startMatch={startMatch}
          deleteMatch={deleteMatch}
        />
      )}

      {page === "conduct" && user.role === "Admin" && (
        <ConductMatch
          matches={matches}
          tournaments={tournaments}
          players={players}
          updateTournamentPlayers={updateTournamentPlayers}
          createMatch={createMatch}
          createTournament={createTournament}
          startMatch={startMatch}
          openMatch={setSelectedMatch}
          setPage={setPage}
        />
      )}

      {page === "tournaments" && (
        <TournamentPage
          matches={matches}
          tournaments={tournaments}
          setPage={setPage}
        />
      )}

      {page === "players" && user.role === "Admin" && (
        <AdminPlayers
          players={players}
          openPlayer={setSelectedPlayer}
          addPlayer={addPlayer}
          deletePlayer={deletePlayer}
        />
      )}

      {page === "player" && (
        <PlayerDashboard
          matches={matches}
          user={user}
          openMatch={setSelectedMatch}
        />
      )}

      {page === "viewer" && (
        <ViewerDashboard
          matches={matches}
          openMatch={setSelectedMatch}
          setPage={setPage}
        />
      )}

      {selectedPlayer && user.role === "Admin" && (
        <PlayerDetailsModal
          player={selectedPlayer}
          close={() => setSelectedPlayer(null)}
        />
      )}

      {selectedMatch && (
        <MatchCentre
          match={matches.find(
            (match) => match.id === selectedMatch.id
          )}
          user={user}
          close={() => setSelectedMatch(null)}
          updateScore={updateScore}
          addEvent={addEvent}
          finishMatch={finishMatch}
          players={players}
        />
      )}

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}

/* =====================================================
   LOGIN
===================================================== */

function LoginScreen({ onLogin }) {
  const [mode, setMode] = useState("viewer");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function submit(e) {
    e.preventDefault();

    const account = USERS[mode];

    if (
      email.trim().toLowerCase() === account.email &&
      password === account.password
    ) {
      onLogin(account);
      return;
    }

    setError("Invalid email or password");
  }

  function googleLogin() {
    onLogin({
      name: "Google Sports Fan",
      email: "google@sportify.com",
      role: "Viewer",
    });
  }

  return (
    <div className="loginPage">
      <div className="loginBackground" />

      <div className="loginBall ballA">⚽</div>
      <div className="loginBall ballB">🏀</div>
      <div className="loginBall ballC">🎾</div>

      <div className="loginLeft">
        <div className="loginBrand">
          <span>⚽</span>
          SPORT<span>IFY</span>
        </div>

        <div className="loginHero">
          <div className="liveLabel">
            <i />
            LIVE SPORTS PLATFORM
          </div>

          <h1>
            THE GAME
            <br />
            <span>STARTS HERE.</span>
          </h1>

          <p>
            Conduct tournaments. Manage live matches. Follow
            every score. Experience sports differently.
          </p>

          <div className="loginScore">
            <div>
              <small>🔴 LIVE</small>
              <strong>82</strong>
              <span>Chennai Kings</span>
            </div>

            <b>VS</b>

            <div>
              <small>10.4 OVERS</small>
              <strong>76</strong>
              <span>Mumbai Strikers</span>
            </div>
          </div>
        </div>
      </div>

      <div className="loginCard">
        <div className="loginCardHeader">
          <span>WELCOME TO SPORTIFY</span>
          <h2>Sign in</h2>
          <p>Choose your account and enter the arena.</p>
        </div>

        <div className="roleTabs">
          {["admin", "player", "viewer"].map((role) => (
            <button
              key={role}
              className={mode === role ? "selected" : ""}
              onClick={() => {
                setMode(role);
                setError("");
              }}
            >
              {role === "admin" && "⚙ Admin"}
              {role === "player" && "🏃 Player"}
              {role === "viewer" && "👁 Viewer"}
            </button>
          ))}
        </div>

        <form onSubmit={submit}>
          <label>
            Email address
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={USERS[mode].email}
              required
            />
          </label>

          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              required
            />
          </label>

          {error && <div className="loginError">{error}</div>}

          <button className="loginButton" type="submit">
            Sign in as {USERS[mode].role} →
          </button>
        </form>

        <div className="or">
          <span />
          OR
          <span />
        </div>

        <button className="googleButton" onClick={googleLogin}>
          <strong>G</strong>
          Continue with Google
        </button>

        <div className="demoCredentials">
          <b>Demo credentials</b>

          <span>
            Admin: admin@sportify.com / admin123
          </span>

          <span>
            Player: player@sportify.com / player123
          </span>

          <span>
            Viewer: viewer@sportify.com / viewer123
          </span>
        </div>
      </div>
    </div>
  );
}

/* =====================================================
   NAVBAR
===================================================== */

function Navbar({ user, page, setPage, logout }) {
  return (
    <nav className="navbar">
      <button className="brand" onClick={() => setPage("home")}>
        <span>⚽</span>
        SPORT<span>IFY</span>
      </button>

      <div className="navLinks">
        <button
          className={page === "home" ? "active" : ""}
          onClick={() => setPage("home")}
        >
          Home
        </button>

        <button
          className={page === "live" ? "active" : ""}
          onClick={() => setPage("live")}
        >
          <i className="navLiveDot" />
          Live
        </button>

        <button
          className={page === "matches" ? "active" : ""}
          onClick={() => setPage("matches")}
        >
          Matches
        </button>

        <button
          onClick={() =>
            setPage(
              user.role === "Admin"
                ? "conduct"
                : user.role === "Player"
                ? "player"
                : "viewer"
            )
          }
        >
          {user.role === "Admin"
            ? "Conduct Match"
            : user.role === "Player"
            ? "My Dashboard"
            : "Dashboard"}
        </button>

        {user.role === "Admin" && (
          <button
            className={page === "players" ? "active" : ""}
            onClick={() => setPage("players")}
          >
            Players
          </button>
        )}

        <button
          className={page === "tournaments" ? "active" : ""}
          onClick={() => setPage("tournaments")}
        >
          Tournaments
        </button>
      </div>

      <div className="userMenu">
        <div className="avatar">
          {user.name.charAt(0)}
        </div>

        <div className="userInfo">
          <strong>{user.name}</strong>
          <small>{user.role}</small>
        </div>

        <button className="logoutButton" onClick={logout}>
          Logout
        </button>
      </div>
    </nav>
  );
}

/* =====================================================
   HOME
===================================================== */

function Home({ user, matches, setPage, openMatch }) {
  const live = matches.filter((m) => m.status === "LIVE");

  return (
    <main>
      <section className="mainHero">
        <div className="heroStadium" />

        <div className="heroLights">
          <i />
          <i />
          <i />
          <i />
        </div>

        <div className="heroBall">⚽</div>
        <div className="heroBall ball2">🏀</div>

        <div className="heroText">
          <div className="liveLabel">
            <i />
            WELCOME BACK, {user.name.toUpperCase()}
          </div>

          <h1>
            LIVE THE GAME.
            <br />
            <span>OWN THE MOMENT.</span>
          </h1>

          <p>
            Your complete sports tournament management platform
            for organizers, players and fans.
          </p>

          <div className="heroActions">
            <button
              className="primaryButton"
              onClick={() => setPage("live")}
            >
              🔴 Watch Live
            </button>

            {user.role === "Admin" && (
              <button
                className="secondaryButton"
                onClick={() => setPage("conduct")}
              >
                🎮 Conduct Match
              </button>
            )}
          </div>
        </div>

        <div className="heroScoreboard">
          <div className="scoreboardTop">
            <span>🔴 LIVE</span>
            <span>SPORTIFY ARENA</span>
          </div>

          <div className="scoreTeams">
            <div>
              <b>CHE</b>
              <small>Chennai Kings</small>
            </div>

            <strong>82 - 76</strong>

            <div>
              <b>MUM</b>
              <small>Mumbai Strikers</small>
            </div>
          </div>

          <div className="scoreboardBottom">
            10.4 OVERS
          </div>
        </div>
      </section>

      <section className="contentSection">
        <div className="sectionHeader">
          <div>
            <span>LIVE NOW</span>
            <h2>Matches happening now</h2>
          </div>

          <button onClick={() => setPage("live")}>
            View all →
          </button>
        </div>

        <div className="liveCards">
          {live.slice(0, 3).map((match) => (
            <button
              className="homeMatchCard"
              key={match.id}
              onClick={() => openMatch(match)}
            >
              <div className="matchCardTop">
                <span>
                  <i className="navLiveDot" /> LIVE
                </span>
                <span>{match.sport}</span>
              </div>

              <div className="homeTeams">
                <div>
                  <span>{match.home}</span>
                  <strong>{match.homeScore}</strong>
                </div>

                <div>
                  <span>{match.away}</span>
                  <strong>{match.awayScore}</strong>
                </div>
              </div>

              <small>
                {match.period} · {match.venue}
              </small>
            </button>
          ))}
        </div>
      </section>

      <section className="sportsUniverse">
        <div className="sectionHeader">
          <div>
            <span>SPORTS UNIVERSE</span>
            <h2>Every sport. One arena.</h2>
          </div>
        </div>

        <div className="sportsGrid">
          {[
            ["🏏", "Cricket"],
            ["⚽", "Football"],
            ["🏀", "Basketball"],
            ["🎾", "Tennis"],
            ["🏸", "Badminton"],
            ["🏐", "Volleyball"],
            ["🤼", "Kabaddi"],
            ["🏑", "Hockey"],
          ].map(([icon, name]) => (
            <button
              key={name}
              onClick={() => setPage("live")}
            >
              <span>{icon}</span>
              <strong>{name}</strong>
              <small>Live scores</small>
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}

/* =====================================================
   LIVE PAGE
===================================================== */

function LivePage({ matches, openMatch }) {
  const liveMatches = matches.filter(
    (match) => match.status === "LIVE"
  );

  return (
    <main className="page">
      <div className="pageBanner">
        <span>🔴 LIVE SPORTS</span>
        <h1>Live Match Centre</h1>
        <p>
          Click any match to open the complete live scoreboard.
        </p>
      </div>

      <div className="liveCounter">
        <div>
          <strong>{liveMatches.length}</strong>
          <span>LIVE MATCHES</span>
        </div>

        <div>
          <strong>{matches.length}</strong>
          <span>TOTAL MATCHES</span>
        </div>
      </div>

      <div className="fullLiveList">
        {liveMatches.length === 0 ? (
          <div className="emptyState">
            <span>🏟️</span>
            <h2>No live matches</h2>
            <p>Admin can start a match from Conduct Match.</p>
          </div>
        ) : (
          liveMatches.map((match) => (
            <button
              className="fullLiveCard"
              key={match.id}
              onClick={() => openMatch(match)}
            >
              <div className="fullLiveHeader">
                <span>
                  <i className="navLiveDot" /> LIVE
                </span>

                <span>{match.sport}</span>

                <span>{match.tournament}</span>
              </div>

              <div className="bigTeams">
                <div>
                  <span>{match.home}</span>
                  <strong>{match.homeScore}</strong>
                </div>

                <div className="versus">
                  <small>{match.period}</small>
                  VS
                </div>

                <div>
                  <span>{match.away}</span>
                  <strong>{match.awayScore}</strong>
                </div>
              </div>

              <div className="liveFooter">
                {match.venue}
                <b>OPEN MATCH CENTRE →</b>
              </div>
            </button>
          ))
        )}
      </div>
    </main>
  );
}

/* =====================================================
   MATCHES
===================================================== */

function MatchesPage({
  matches,
  user,
  openMatch,
  startMatch,
  deleteMatch,
}) {
  return (
    <main className="page">
      <div className="pageTitle">
        <div>
          <span>FIXTURES</span>
          <h1>Matches</h1>
        </div>
      </div>

      <div className="matchGrid">
        {matches.map((match) => (
          <article className="matchCard" key={match.id}>
            <div className="cardTop">
              <span>{match.sport}</span>
              <b
                className={
                  match.status === "LIVE"
                    ? "liveText"
                    : ""
                }
              >
                {match.status}
              </b>
            </div>

            <small>{match.tournament}</small>

            <div className="matchScore">
              <div>
                <span>{match.home}</span>
                <strong>{match.homeScore}</strong>
              </div>

              <div>
                <span>{match.away}</span>
                <strong>{match.awayScore}</strong>
              </div>
            </div>

            <p>
              {match.period} · {match.venue}
            </p>

            <div className="cardButtons">
              {match.status === "SCHEDULED" &&
                user.role === "Admin" && (
                  <button
                    className="primarySmall"
                    onClick={() => startMatch(match.id)}
                  >
                    ▶ Start
                  </button>
                )}

              <button onClick={() => openMatch(match)}>
                Match Centre
              </button>

              {user.role === "Admin" && (
                <button
                  className="deleteButton"
                  onClick={() => deleteMatch(match.id)}
                >
                  Delete
                </button>
              )}
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}

/* =====================================================
   CONDUCT MATCH
===================================================== */

function ConductMatch({
  matches,
  tournaments,
  players,
  updateTournamentPlayers,
  createMatch,
  createTournament,
  startMatch,
  openMatch,
  setPage,
}) {
  const [mode, setMode] = useState("match");
  const [selectedTournamentId, setSelectedTournamentId] = useState(
    tournaments[0]?.id || ""
  );
  const [tournamentForm, setTournamentForm] = useState({
    name: "",
    sport: "Cricket",
  });
  const [form, setForm] = useState({
    sport: tournaments[0]?.sport || "Cricket",
    tournament: tournaments[0]?.name || "",
    home: "",
    away: "",
    venue: "Sportify Arena",
    homePlayerIds: [],
    awayPlayerIds: [],
  });
  const [error, setError] = useState("");

  const selectedTournament = tournaments.find(
    (tournament) =>
      String(tournament.id) === String(selectedTournamentId)
  );

  const tournamentPlayers = players.filter((player) =>
    (selectedTournament?.playerIds || []).includes(player.id)
  );

  function submitTournament(e) {
    e.preventDefault();
    setError("");

    if (!tournamentForm.name.trim()) {
      setError("Please enter a tournament name.");
      return;
    }

    const created = createTournament({
      name: tournamentForm.name,
      sport: tournamentForm.sport,
      playerIds: [],
    });

    if (!created) return;

    setTournamentForm({
      name: "",
      sport: "Cricket",
    });

    setSelectedTournamentId(created.id);

    setForm((current) => ({
      ...current,
      sport: created.sport,
      tournament: created.name,
      homePlayerIds: [],
      awayPlayerIds: [],
    }));

    setMode("players");
  }

  function submitMatch(e) {
    e.preventDefault();
    setError("");

    const home = form.home.trim();
    const away = form.away.trim();
    const venue = form.venue.trim();

    if (!form.tournament) {
      setError("Please create or select a tournament first.");
      return;
    }

    if (!home || !away || !venue) {
      setError("Please complete all match details.");
      return;
    }

    if (home.toLowerCase() === away.toLowerCase()) {
      setError("Home and Away teams must be different.");
      return;
    }

    createMatch({
      ...form,
      home,
      away,
      venue,
      homePlayerIds: form.homePlayerIds,
      awayPlayerIds: form.awayPlayerIds,
    });

    setForm((current) => ({
      ...current,
      home: "",
      away: "",
      venue: "Sportify Arena",
      homePlayerIds: [],
      awayPlayerIds: [],
    }));
  }

  function toggleTournamentPlayer(playerId) {
    if (!selectedTournament) return;

    const currentIds = selectedTournament.playerIds || [];

    const updatedIds = currentIds.includes(playerId)
      ? currentIds.filter((id) => id !== playerId)
      : [...currentIds, playerId];

    updateTournamentPlayers(
      selectedTournament.id,
      updatedIds
    );
  }

  function toggleMatchPlayer(side, playerId) {
    setForm((current) => {
      const teamKey =
        side === "home"
          ? "homePlayerIds"
          : "awayPlayerIds";

      const otherKey =
        side === "home"
          ? "awayPlayerIds"
          : "homePlayerIds";

      const selected = current[teamKey];

      if (selected.includes(playerId)) {
        return {
          ...current,
          [teamKey]: selected.filter(
            (id) => id !== playerId
          ),
        };
      }

      return {
        ...current,
        [teamKey]: [...selected, playerId],
        [otherKey]: current[otherKey].filter(
          (id) => id !== playerId
        ),
      };
    });
  }

  function selectTournament(id) {
    const tournament = tournaments.find(
      (item) => String(item.id) === String(id)
    );

    if (!tournament) return;

    setSelectedTournamentId(tournament.id);

    setForm((current) => ({
      ...current,
      sport: tournament.sport,
      tournament: tournament.name,
      homePlayerIds: [],
      awayPlayerIds: [],
    }));
  }

  return (
    <main className="page">
      <div className="pageBanner conductBanner">
        <span>🎮 ADMIN CONTROL ROOM</span>
        <h1>Conduct Tournament</h1>
        <p>
          Create tournaments, register players, build fixtures
          and control live matches from one professional workspace.
        </p>
      </div>

      <div className="conductTabs">
        <button
          type="button"
          className={mode === "match" ? "active" : ""}
          onClick={() => setMode("match")}
        >
          ⚔️ Create Match
        </button>

        <button
          type="button"
          className={mode === "tournament" ? "active" : ""}
          onClick={() => setMode("tournament")}
        >
          🏆 Create Tournament
        </button>

        <button
          type="button"
          className={mode === "players" ? "active" : ""}
          onClick={() => setMode("players")}
        >
          👥 Add Players
        </button>
      </div>

      {mode === "tournament" && (
        <section className="managementPanel">
          <div className="managementPanelHeader">
            <div>
              <span>NEW COMPETITION</span>
              <h2>Create Tournament</h2>
              <p>
                Create a competition first, then add registered
                players and build fixtures.
              </p>
            </div>
            <div className="managementIcon">🏆</div>
          </div>

          <form
            className="tournamentForm"
            onSubmit={submitTournament}
          >
            <div className="formField">
              <label>Tournament Name</label>
              <input
                type="text"
                placeholder="Inter College Championship"
                value={tournamentForm.name}
                onChange={(e) =>
                  setTournamentForm({
                    ...tournamentForm,
                    name: e.target.value,
                  })
                }
              />
            </div>

            <div className="formField">
              <label>Main Sport</label>
              <select
                value={tournamentForm.sport}
                onChange={(e) =>
                  setTournamentForm({
                    ...tournamentForm,
                    sport: e.target.value,
                  })
                }
              >
                {SPORTS.map((sport) => (
                  <option key={sport} value={sport}>
                    {sport}
                  </option>
                ))}
              </select>
            </div>

            {error && (
              <div className="formError">⚠ {error}</div>
            )}

            <button
              type="submit"
              className="professionalPrimaryButton"
            >
              ＋ Create Tournament
            </button>
          </form>
        </section>
      )}

      {mode === "players" && (
        <section className="rosterManager">
          <div className="rosterManagerHeader">
            <div>
              <span>TOURNAMENT ROSTER</span>
              <h2>Build Your Tournament Team</h2>
              <p>
                Select any registered player and add them to
                this tournament roster.
              </p>
            </div>

            <div className="rosterCounter">
              <strong>{tournamentPlayers.length}</strong>
              <span>Players Added</span>
            </div>
          </div>

          <div className="rosterSelector">
            <div className="formField">
              <label>Select Tournament</label>
              <select
                value={selectedTournamentId}
                onChange={(e) =>
                  selectTournament(e.target.value)
                }
              >
                {tournaments.length === 0 ? (
                  <option value="">No tournaments available</option>
                ) : (
                  tournaments.map((tournament) => (
                    <option
                      key={tournament.id}
                      value={tournament.id}
                    >
                      {tournament.name}
                    </option>
                  ))
                )}
              </select>
            </div>

            <button
              type="button"
              className="outlineButton"
              onClick={() => setPage("players")}
            >
              👤 Manage Players
            </button>
          </div>

          {!selectedTournament ? (
            <div className="professionalEmptyState">
              <div>🏆</div>
              <h3>No tournament selected</h3>
              <p>
                Create a tournament first, then return here
                to build its roster.
              </p>
              <button
                type="button"
                className="professionalPrimaryButton"
                onClick={() => setMode("tournament")}
              >
                Create Tournament
              </button>
            </div>
          ) : players.length === 0 ? (
            <div className="professionalEmptyState">
              <div>👥</div>
              <h3>No registered players</h3>
              <p>
                Add players from the Players page before
                building your tournament roster.
              </p>
              <button
                type="button"
                className="professionalPrimaryButton"
                onClick={() => setPage("players")}
              >
                ＋ Add Player
              </button>
            </div>
          ) : (
            <>
              <div className="selectedTournamentInfo">
                <div>
                  <span>SELECTED TOURNAMENT</span>
                  <strong>{selectedTournament.name}</strong>
                  <small>🏅 {selectedTournament.sport}</small>
                </div>
                <div className="selectedTournamentStatus">
                  {selectedTournament.status}
                </div>
              </div>

              <div className="professionalRosterGrid">
                {players.map((player) => {
                  const checked = (
                    selectedTournament.playerIds || []
                  ).includes(player.id);

                  return (
                    <label
                      className={`professionalRosterPlayer ${
                        checked ? "selected" : ""
                      }`}
                      key={player.id}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() =>
                          toggleTournamentPlayer(player.id)
                        }
                      />

                      <div className="rosterCheck">
                        {checked ? "✓" : ""}
                      </div>

                      <div className="professionalRosterAvatar">
                        {player.name
                          .charAt(0)
                          .toUpperCase()}
                      </div>

                      <div className="professionalRosterInfo">
                        <strong>{player.name}</strong>
                        <span>
                          #{player.jersey || "--"} · {player.team || "No Team"}
                        </span>
                        <small>
                          {player.sport} · {player.position || "Player"}
                        </small>
                      </div>

                      <div
                        className={`rosterAction ${
                          checked ? "added" : ""
                        }`}
                      >
                        {checked ? "ADDED" : "ADD"}
                      </div>
                    </label>
                  );
                })}
              </div>
            </>
          )}
        </section>
      )}

      {mode === "match" && (
        <div className="professionalConductGrid">
          <form
            className="professionalMatchForm"
            onSubmit={submitMatch}
          >
            <div className="formSectionHeading">
              <span>CREATE FIXTURE</span>
              <h2>New Match</h2>
              <p>
                Select a tournament and assign its players
                to the two teams.
              </p>
            </div>

            <div className="formField">
              <label>Tournament</label>
              <select
                value={selectedTournamentId}
                onChange={(e) =>
                  selectTournament(e.target.value)
                }
              >
                {tournaments.length === 0 ? (
                  <option value="">
                    Create a tournament first
                  </option>
                ) : (
                  tournaments.map((tournament) => (
                    <option
                      key={tournament.id}
                      value={tournament.id}
                    >
                      {tournament.name}
                    </option>
                  ))
                )}
              </select>
            </div>

            <div className="formField">
              <label>Sport</label>
              <select
                value={form.sport}
                onChange={(e) =>
                  setForm({
                    ...form,
                    sport: e.target.value,
                  })
                }
              >
                {SPORTS.map((sport) => (
                  <option key={sport} value={sport}>
                    {sport}
                  </option>
                ))}
              </select>
            </div>

            <div className="twoFields">
              <div className="formField">
                <label>Home Team</label>
                <input
                  placeholder="Chennai Kings"
                  value={form.home}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      home: e.target.value,
                    })
                  }
                />
              </div>

              <div className="formField">
                <label>Away Team</label>
                <input
                  placeholder="Mumbai Strikers"
                  value={form.away}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      away: e.target.value,
                    })
                  }
                />
              </div>
            </div>

            <div className="formField">
              <label>Venue</label>
              <input
                placeholder="Sportify Arena"
                value={form.venue}
                onChange={(e) =>
                  setForm({
                    ...form,
                    venue: e.target.value,
                  })
                }
              />
            </div>

            <div className="teamAssignment">
              <div className="teamAssignmentHeader">
                <span>PLAYER ASSIGNMENT</span>
                <h3>Select Match Players</h3>
                <p>
                  Only players added to the selected tournament
                  are available here.
                </p>
              </div>

              <div className="teamAssignmentGrid">
                <div className="teamAssignmentBox">
                  <div className="teamAssignmentTitle">
                    <span>HOME TEAM</span>
                    <strong>{form.home || "Home Team"}</strong>
                  </div>

                  <div className="teamPlayerList">
                    {tournamentPlayers.length === 0 ? (
                      <small>
                        Add players to the tournament first.
                      </small>
                    ) : (
                      tournamentPlayers.map((player) => (
                        <label
                          className={
                            form.homePlayerIds.includes(player.id)
                              ? "checked"
                              : ""
                          }
                          key={player.id}
                        >
                          <input
                            type="checkbox"
                            checked={form.homePlayerIds.includes(
                              player.id
                            )}
                            onChange={() =>
                              toggleMatchPlayer(
                                "home",
                                player.id
                              )
                            }
                          />
                          <span>{player.name}</span>
                        </label>
                      ))
                    )}
                  </div>
                </div>

                <div className="teamAssignmentBox">
                  <div className="teamAssignmentTitle">
                    <span>AWAY TEAM</span>
                    <strong>{form.away || "Away Team"}</strong>
                  </div>

                  <div className="teamPlayerList">
                    {tournamentPlayers.length === 0 ? (
                      <small>
                        Add players to the tournament first.
                      </small>
                    ) : (
                      tournamentPlayers.map((player) => (
                        <label
                          className={
                            form.awayPlayerIds.includes(player.id)
                              ? "checked"
                              : ""
                          }
                          key={player.id}
                        >
                          <input
                            type="checkbox"
                            checked={form.awayPlayerIds.includes(
                              player.id
                            )}
                            onChange={() =>
                              toggleMatchPlayer(
                                "away",
                                player.id
                              )
                            }
                          />
                          <span>{player.name}</span>
                        </label>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </div>

            {error && (
              <div className="formError">⚠ {error}</div>
            )}

            <button
              type="submit"
              className="professionalPrimaryButton fullButton"
            >
              ⚔ Create Match
            </button>
          </form>

          <section className="professionalMatchControl">
            <div className="formSectionHeading">
              <span>MATCH CONTROL</span>
              <h2>Fixtures</h2>
              <p>
                Start scheduled matches and open live control.
              </p>
            </div>

            {matches.length === 0 ? (
              <div className="professionalEmptyState small">
                <div>⚔️</div>
                <h3>No fixtures yet</h3>
                <p>
                  Your created matches will appear here.
                </p>
              </div>
            ) : (
              <div className="professionalFixtureList">
                {matches.slice(0, 10).map((match) => (
                  <article
                    className="professionalFixture"
                    key={match.id}
                  >
                    <div className="fixtureInfo">
                      <div className="fixtureTeams">
                        <strong>{match.home}</strong>
                        <span>VS</span>
                        <strong>{match.away}</strong>
                      </div>
                      <small>
                        {match.sport} · {match.tournament}
                      </small>
                    </div>

                    <div className="fixtureActions">
                      <span
                        className={`fixtureStatus ${match.status.toLowerCase()}`}
                      >
                        {match.status}
                      </span>

                      {match.status === "SCHEDULED" && (
                        <button
                          type="button"
                          className="startButton"
                          onClick={() =>
                            startMatch(match.id)
                          }
                        >
                          ▶ Start
                        </button>
                      )}

                      <button
                        type="button"
                        className="controlButton"
                        onClick={() => openMatch(match)}
                      >
                        Match Control →
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>
      )}
    </main>
  );
}

/* =====================================================
   ADMIN PLAYER DIRECTORY
===================================================== */

function AdminPlayers({ players, openPlayer, addPlayer, deletePlayer }) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", jersey: "", sport: "Cricket", team: "", position: "", age: "", nationality: "Indian", phone: "", email: "" });
  const [error, setError] = useState("");

  function submit(e) {
    e.preventDefault();
    const required = ["name", "jersey", "team", "position", "age", "phone", "email"];
    if (required.some((key) => !String(form[key]).trim())) {
      setError("Please fill all required player details.");
      return;
    }
    if (Number(form.age) < 10 || Number(form.age) > 70) {
      setError("Enter a valid player age.");
      return;
    }
    addPlayer({ ...form, age: Number(form.age) });
    setForm({ name: "", jersey: "", sport: "Cricket", team: "", position: "", age: "", nationality: "Indian", phone: "", email: "" });
    setError("");
    setShowForm(false);
  }

  return (
    <main className="page">
      <div className="pageBanner">
        <span>👥 ADMIN MANAGEMENT</span>
        <h1>Player Directory</h1>
        <p>Register players, maintain their profiles and open complete performance details from one professional control panel.</p>
      </div>

      <div className="playerAdminHeader">
        <div><span>REGISTERED PLAYERS</span><h2>{players.length} Players</h2></div>
        <div className="playerAdminHeaderActions"><div className="playerAdminBadge">🔒 ADMIN ACCESS</div><button className="primarySmall" onClick={() => setShowForm((value) => !value)}>{showForm ? "Close Form" : "+ Add Player"}</button></div>
      </div>

      {showForm && (
        <form className="playerAddPanel" onSubmit={submit}>
          <div className="panelTitle"><span>PLAYER REGISTRATION</span><h2>Add New Player</h2></div>
          <div className="playerFormGrid">
            <label>Full Name<input placeholder="Player full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
            <label>Jersey No.<input type="number" min="0" max="999" placeholder="07" value={form.jersey} onChange={(e) => setForm({ ...form, jersey: e.target.value })} /></label>
            <label>Sport<select value={form.sport} onChange={(e) => setForm({ ...form, sport: e.target.value })}>{SPORTS.map((sport) => <option key={sport}>{sport}</option>)}</select></label>
            <label>Team<input placeholder="Team name" value={form.team} onChange={(e) => setForm({ ...form, team: e.target.value })} /></label>
            <label>Position<input placeholder="Forward / Bowler / Guard" value={form.position} onChange={(e) => setForm({ ...form, position: e.target.value })} /></label>
            <label>Age<input type="number" min="10" max="70" placeholder="21" value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} /></label>
            <label>Nationality<input value={form.nationality} onChange={(e) => setForm({ ...form, nationality: e.target.value })} /></label>
            <label>Phone<input placeholder="+91 98765 43210" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></label>
            <label>Email<input type="email" placeholder="player@sportify.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label>
          </div>
          {error && <div className="formError">{error}</div>}
          <button className="primaryButton" type="submit">Save Player</button>
        </form>
      )}

      <div className="playerAdminGrid">
        {players.map((player) => (
          <article className="playerAdminCard" key={player.id}>
            <div className="playerAdminTop"><div className="playerProfileAvatar">{player.name.charAt(0).toUpperCase()}</div><span className="playerStatus">{player.status}</span></div>
            <div className="playerAdminIdentity"><div><h2>{player.name}</h2><p>{player.position} · {player.team}</p></div><strong>#{player.jersey}</strong></div>
            <div className="playerQuickStats"><div><strong>{player.matches}</strong><span>Matches</span></div><div><strong>{player.wins}</strong><span>Wins</span></div><div><strong>{player.points}</strong><span>Points</span></div></div>
            <div className="playerCardActions"><button className="playerDetailsButton" onClick={() => openPlayer(player)}>View Full Player Details →</button><button className="playerRemoveButton" onClick={() => deletePlayer(player.id)}>Remove</button></div>
          </article>
        ))}
      </div>
    </main>
  );
}

function PlayerDetailsModal({ player, close }) {
  return (
    <div className="modalBackground" onClick={close}>
      <div className="playerDetailsModal" onClick={(e) => e.stopPropagation()}>
        <button className="closeModal" onClick={close}>×</button>
        <div className="playerDetailsHero"><div className="largePlayerAvatar">{player.name.charAt(0).toUpperCase()}</div><div><span>PLAYER PROFILE · #{player.jersey}</span><h1>{player.name}</h1><p>{player.position} · {player.team} · {player.sport}</p></div><div className="playerStatus largeStatus">{player.status}</div></div>
        <div className="playerDetailStats"><div><span>MATCHES</span><strong>{player.matches}</strong></div><div><span>WINS</span><strong>{player.wins}</strong></div><div><span>POINTS</span><strong>{player.points}</strong></div><div><span>GOALS / SCORE</span><strong>{player.goals || 0}</strong></div></div>
        <div className="playerDetailsColumns">
          <section className="playerInfoPanel"><span>PERSONAL INFORMATION</span><h3>Player Information</h3><div className="detailRows"><div><small>Full Name</small><strong>{player.name}</strong></div><div><small>Age</small><strong>{player.age} years</strong></div><div><small>Nationality</small><strong>{player.nationality}</strong></div><div><small>Sport</small><strong>{player.sport}</strong></div><div><small>Team</small><strong>{player.team}</strong></div><div><small>Position</small><strong>{player.position}</strong></div><div><small>Phone</small><strong>{player.phone}</strong></div><div><small>Email</small><strong>{player.email}</strong></div></div></section>
          <section className="playerInfoPanel"><span>PERFORMANCE</span><h3>Performance Summary</h3><div className="performanceList"><div><span>Win Rate</span><strong>{player.matches ? Math.round((player.wins / player.matches) * 100) : 0}%</strong></div><div><span>Points</span><strong>{player.points}</strong></div><div><span>Goals / Score</span><strong>{player.goals || 0}</strong></div><div><span>Assists</span><strong>{player.assists || 0}</strong></div></div><div className="achievementBox"><small>ACHIEVEMENTS</small>{(player.achievements || []).length ? player.achievements.map((achievement) => <div key={achievement}>🏆 {achievement}</div>) : <div>No achievements recorded yet.</div>}</div></section>
        </div>
      </div>
    </div>
  );
}

/* =====================================================
   PLAYER DASHBOARD
===================================================== */

function PlayerDashboard({ matches, user, openMatch }) {
  const playerMatches = matches.filter((m) =>
    m.home === user.name || m.away === user.name ||
    (m.homePlayerIds || []).some((id) => id === 1 && user.email === "player@sportify.com") ||
    (m.awayPlayerIds || []).some((id) => id === 1 && user.email === "player@sportify.com")
  );
  const live = playerMatches.filter((m) => m.status === "LIVE");
  const wins = playerMatches.filter((m) => (m.home === user.name && m.homeScore > m.awayScore) || (m.away === user.name && m.awayScore > m.homeScore)).length;

  return <main className="page">
    <div className="playerDashboardHero"><div><span>🏃 PLAYER DASHBOARD</span><h1>Welcome back, {user.name}.</h1><p>Track your assigned matches, live performance and tournament activity.</p></div><div className="playerAvatar largeDashboardAvatar">{user.name[0]}</div></div>
    <div className="statsGrid"><div><strong>{playerMatches.length}</strong><span>Matches</span></div><div><strong>{wins}</strong><span>Wins</span></div><div><strong>{live.length}</strong><span>Live Now</span></div><div><strong>{new Set(playerMatches.map((m) => m.tournament)).size}</strong><span>Tournaments</span></div></div>
    <h2 className="dashboardHeading">My Matches</h2>
    <div className="matchGrid">{playerMatches.length ? playerMatches.map((match) => <button className="homeMatchCard" key={match.id} onClick={() => openMatch(match)}><div className="matchCardTop"><span>{match.status === "LIVE" ? "🔴 LIVE" : match.status}</span><span>{match.sport}</span></div><div className="homeTeams"><div><span>{match.home}</span><strong>{match.homeScore}</strong></div><div><span>{match.away}</span><strong>{match.awayScore}</strong></div></div><small>{match.tournament} · {match.period}</small></button>) : <div className="emptyState"><span>🏟️</span><h2>No assigned matches</h2><p>Ask the tournament admin to add you to a tournament and fixture.</p></div>}</div>
  </main>;
}

/* =====================================================
   MATCH CENTRE
===================================================== */

function MatchCentre({ match, user, close, updateScore, addEvent, finishMatch, players = [] }) {
  if (!match) return null;
  const admin = user.role === "Admin";
  const [eventText, setEventText] = useState("");
  const homePlayers = match.homePlayerIds || [];
  const awayPlayers = match.awayPlayerIds || [];
  const playerName = (id) => players.find((p) => p.id === id)?.name || `Player #${id}`;

  function recordEvent(e) { e.preventDefault(); if (!eventText.trim()) return; addEvent(match.id, `${match.period} — ${eventText.trim()}`); setEventText(""); }

  return <div className="modalBackground" onClick={close}>
    <div className="matchCentreModal" onClick={(e) => e.stopPropagation()}>
      <button className="closeModal" onClick={close}>×</button>
      <div className="matchCentreHeader"><div><span>{match.status === "LIVE" ? "🔴 LIVE MATCH CENTRE" : "MATCH CENTRE"}</span><h1>{match.tournament}</h1><p>{match.sport} · {match.venue}</p></div><b className={match.status === "LIVE" ? "livePill" : "statusPill"}>{match.status}</b></div>
      <div className="centreScore"><div><span>{match.home}</span><strong>{match.homeScore}</strong></div><div className="centreVersus"><small>{match.period}</small>VS</div><div><span>{match.away}</span><strong>{match.awayScore}</strong></div></div>
      {admin && match.status === "LIVE" && <div className="scoreControlPanel"><div><span>HOME SCORE</span><div><button onClick={() => updateScore(match.id, "home", -1, "Home score -1")}>−</button><strong>{match.homeScore}</strong><button onClick={() => updateScore(match.id, "home", 1, "Home score +1")}>+</button></div></div><div><span>AWAY SCORE</span><div><button onClick={() => updateScore(match.id, "away", -1, "Away score -1")}>−</button><strong>{match.awayScore}</strong><button onClick={() => updateScore(match.id, "away", 1, "Away score +1")}>+</button></div></div></div>}
      <div className="matchCentreColumns"><section className="centrePanel"><span>PLAYERS</span><h3>Match Line-up</h3><div className="lineupGrid"><div><b>{match.home}</b>{homePlayers.length ? homePlayers.map((id) => <span key={id}>{playerName(id)}</span>) : <small>No players assigned</small>}</div><div><b>{match.away}</b>{awayPlayers.length ? awayPlayers.map((id) => <span key={id}>{playerName(id)}</span>) : <small>No players assigned</small>}</div></div></section><section className="centrePanel"><span>MATCH EVENTS</span><h3>Live Timeline</h3><div className="eventList">{(match.events || []).map((event, i) => <div key={`${event}-${i}`}><i />{event}</div>)}</div>{admin && match.status === "LIVE" && <form className="eventForm" onSubmit={recordEvent}><input value={eventText} onChange={(e) => setEventText(e.target.value)} placeholder="Add match event..." /><button type="submit">Add</button></form>}</section></div>
      {admin && match.status === "LIVE" && <button className="finishMatchButton" onClick={() => finishMatch(match.id)}>🏁 Finish Match</button>}
    </div>
  </div>;
}

/* =====================================================
   TOURNAMENTS
===================================================== */

function TournamentPage({ matches, tournaments, setPage }) {
  return (
    <main className="page">
      <div className="pageBanner">
        <span>🏆 COMPETITIONS</span>
        <h1>Tournaments</h1>
        <p>Explore competitions, see fixture counts and open their matches.</p>
      </div>

      <div className="tournamentGrid">
        {tournaments.map((tournament) => {
          const tournamentMatches = matches.filter((match) => match.tournament === tournament.name);
          const live = tournamentMatches.filter((match) => match.status === "LIVE").length;
          return (
            <article className="tournamentCard" key={tournament.id}>
              <div className="trophy">🏆</div>
              <span>SPORTIFY COMPETITION · {tournament.status}</span>
              <h2>{tournament.name}</h2>
              <p>{tournament.sport} · {tournamentMatches.length} matches{live ? ` · ${live} live` : ""}</p>
              <button onClick={() => setPage("matches")}>View Matches →</button>
            </article>
          );
        })}
      </div>
    </main>
  );
}

export default App;
