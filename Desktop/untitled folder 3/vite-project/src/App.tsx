import React, { useState, useEffect } from 'react';
import "./App.css";
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  type TeamMember = { name: string; hasBought: boolean };

  const defaultTeam: TeamMember[] = [
    { name: 'Seymur', hasBought: false },
    { name: 'Azad', hasBought: false },
    { name: 'Farid', hasBought: false },
    { name: 'Mirali', hasBought: false },
    { name: 'Xatai', hasBought: false },
  ];

  const [team, setTeam] = useState<TeamMember[]>(() => {
    const saved = localStorage.getItem('team');
    return saved ? (JSON.parse(saved) as TeamMember[]) : defaultTeam;
  });

  useEffect(() => {
    localStorage.setItem('team', JSON.stringify(team));
  }, [team]);

  const updateName = (index:number, newName: string) => {
    const copy = [...team];
    copy[index].name = newName;
    setTeam(copy);
  };

  const refreshPage = () => {
    const resetTeam = team.map(member => ({ ...member, hasBought: false }));
    setTeam(resetTeam);
    toast("Week reset!");
  };

  const pickRandom = () => {
    const remaining = team.filter(m => !m.hasBought);

    if (remaining.length === 0) {
      toast("Everyone has bought coffee this week!");
      return;
    }

    const chosen = remaining[Math.floor(Math.random() * remaining.length)];

    setTeam(team.map(m =>
      m.name === chosen.name ? { ...m, hasBought: true } : m
    ));
  };

  return (
    <div className="my-component-background">
      <header className="header">
        <div>
          <h1>Coffee Buyer App</h1>
          <p>Randomly decide who buys coffee each day</p>
        </div>
      </header>

      <div>
        <h3>Team Members</h3>
        {team.map((m, i) => (
          <div key={i}>
            <input
              value={m.name}
              onChange={e => updateName(i, e.target.value)}
              style={{ textDecoration: m.hasBought ? 'line-through' : 'none' }}
            />
            {m.hasBought && " ✅"}
          </div>
        ))}

        <button onClick={refreshPage}>Reset Week</button>
        <div></div>
        <button onClick={pickRandom}>Pick Today's Coffee Buyer</button>
      </div>
      <ToastContainer aria-label={undefined}/>
    </div>
  );
}

export default App;



