import { useState, useMemo } from "react";

export default function StartupConnect() {
  const [query, setQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [selectedStartup, setSelectedStartup] = useState(null);
  const [showPitchModal, setShowPitchModal] = useState(false);
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [pitchText, setPitchText] = useState("");
  const [teamSkills, setTeamSkills] = useState("");
  const [attendees, setAttendees] = useState([]);
  const [meetDate, setMeetDate] = useState("");
  const [connectionLog, setConnectionLog] = useState([]);

  // Mock data: startups and investors
  const startups = useMemo(
    () => [
      {
        id: "s1",
        name: "Sproutly",
        sector: "FoodTech",
        stage: "Pre-Seed",
        summary: "AI-enabled supply chain for microfarmers.",
        founder: "Anita Rao",
        traction: { users: 1200, revenueM: 0.08 },
        skillsNeeded: ["Full-stack", "Marketing", "Operations"],
        milestones: [
          { date: "2025-07-01", text: "Pilot with 3 farms" },
          { date: "2025-10-10", text: "Reached 1k users" },
        ],
      },
      {
        id: "s2",
        name: "Threadly",
        sector: "Fashion",
        stage: "Seed",
        summary: "Sustainable fabrics marketplace for indie designers.",
        founder: "Rohit Sengupta",
        traction: { users: 3400, revenueM: 0.22 },
        skillsNeeded: ["Logistics", "Sourcing", "Frontend"],
        milestones: [
          { date: "2025-03-15", text: "Closed 10 distributor deals" },
        ],
      },
      {
        id: "s3",
        name: "CodeKitchen",
        sector: "Services",
        stage: "Idea",
        summary: "On-demand dev teams for small restaurants and retailers.",
        founder: "Priya Menon",
        traction: { users: 40, revenueM: 0.0 },
        skillsNeeded: ["Backend", "Sales"],
        milestones: [],
      },
    ],
    []
  );

  const investors = useMemo(
    () => [
      { id: "i1", name: "VentureSpring", type: "VC", focus: ["FoodTech", "SaaS"] },
      { id: "i2", name: "Angel Rishi", type: "Angel", focus: ["Fashion", "Marketplaces"] },
      { id: "i3", name: "SeedLane", type: "Syndicate", focus: ["Services", "B2B"] },
    ],
    []
  );

  // Filtered view
  const filtered = startups.filter((s) => {
    const matchesQuery = [s.name, s.summary, s.founder, s.sector]
      .join(" ")
      .toLowerCase()
      .includes(query.toLowerCase());
    const roleOk = roleFilter === "all" || s.sector === roleFilter;
    return matchesQuery && roleOk;
  });

  function openPitch(startup) {
    setSelectedStartup(startup);
    setPitchText(`Hi, I'm ${startup.founder} from ${startup.name}. We...`);
    setShowPitchModal(true);
  }

  function submitPitch() {
    // In a real app: send pitch to backend, notify investors, record metrics.
    setConnectionLog((l) => [
      ...l,
      { type: "pitch", startup: selectedStartup.name, time: new Date().toISOString() },
    ]);
    setShowPitchModal(false);
    alert("Pitch submitted — mock flow: investors will be notified in production.");
  }

  function scheduleMeet() {
    setConnectionLog((l) => [
      ...l,
      { type: "meet", startup: selectedStartup.name, date: meetDate, attendees },
    ]);
    setShowScheduleModal(false);
    alert("Pitch meet scheduled (mock).");
  }

  function connectInvestor(startup, investor) {
    setConnectionLog((l) => [
      ...l,
      { type: "connect", startup: startup.name, investor: investor.name, time: new Date().toISOString() },
    ]);
    alert(`Connected ${startup.name} with ${investor.name} (mock).`);
  }

  function addAttendee(name) {
    if (!name) return;
    setAttendees((a) => [...a, name]);
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <header className="max-w-6xl mx-auto mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">StartupConnect</h1>
            <p className="text-sm text-slate-600">Connect founders, investors & talent — one page demo</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="px-3 py-1 bg-white rounded shadow text-sm">Sign in</button>
            <button className="px-3 py-1 bg-indigo-600 text-white rounded shadow text-sm">Get Listed</button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto grid grid-cols-12 gap-6">
        {/* Left: Search & list */}
        <section className="col-span-8">
          <div className="bg-white p-4 rounded shadow">
            <div className="flex gap-3">
              <input
                className="flex-1 border rounded px-3 py-2"
                placeholder="Search startups, founders, sectors..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <select
                className="border rounded px-3 py-2"
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
              >
                <option value="all">All sectors</option>
                <option value="FoodTech">FoodTech</option>
                <option value="Fashion">Fashion</option>
                <option value="Services">Services</option>
              </select>
            </div>

            <div className="mt-4 space-y-3">
              {filtered.map((s) => (
                <article key={s.id} className="border rounded p-4 flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-indigo-400 to-pink-400 rounded flex items-center justify-center text-white font-bold">
                    {s.name[0]}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start gap-3">
                      <div>
                        <h3 className="font-semibold text-lg">{s.name}</h3>
                        <p className="text-sm text-slate-600">{s.summary}</p>
                        <div className="text-xs text-slate-500 mt-1">Founder: {s.founder} • Stage: {s.stage}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm">Users: {s.traction.users}</div>
                        <div className="text-sm">Revenue: ${s.traction.revenueM}M</div>
                      </div>
                    </div>

                    <div className="mt-3 flex gap-2 items-center">
                      <button
                        className="px-3 py-1 bg-indigo-600 text-white rounded text-sm"
                        onClick={() => openPitch(s)}
                      >
                        Create Pitch
                      </button>
                      <button
                        className="px-3 py-1 bg-white border rounded text-sm"
                        onClick={() => setSelectedStartup(s)}
                      >
                        View Detail
                      </button>
                      <div className="text-xs text-slate-500 ml-2">Needs: {s.skillsNeeded.join(", ")}</div>
                    </div>
                  </div>
                </article>
              ))}

              {filtered.length === 0 && (
                <div className="text-center text-slate-500 py-10">No startups match your query.</div>
              )}
            </div>
          </div>

          {/* Quick analytics / engagement */}
          <div className="mt-4 grid grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded shadow">
              <div className="text-sm text-slate-500">Total Startups</div>
              <div className="text-2xl font-bold">{startups.length}</div>
            </div>
            <div className="bg-white p-4 rounded shadow">
              <div className="text-sm text-slate-500">Investors</div>
              <div className="text-2xl font-bold">{investors.length}</div>
            </div>
            <div className="bg-white p-4 rounded shadow">
              <div className="text-sm text-slate-500">Upcoming Meets</div>
              <div className="text-2xl font-bold">{connectionLog.filter((c) => c.type === "meet").length}</div>
            </div>
          </div>
        </section>

        {/* Right: Detail + Investors + Team builder */}
        <aside className="col-span-4">
          <div className="bg-white p-4 rounded shadow space-y-4">
            <h2 className="font-semibold">Details</h2>
            {selectedStartup ? (
              <div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-indigo-400 to-pink-400 rounded flex items-center justify-center text-white font-bold">{selectedStartup.name[0]}</div>
                  <div>
                    <div className="font-semibold">{selectedStartup.name}</div>
                    <div className="text-xs text-slate-500">Founder: {selectedStartup.founder}</div>
                  </div>
                </div>

                <p className="mt-3 text-sm text-slate-700">{selectedStartup.summary}</p>

                <div className="mt-3">
                  <h4 className="text-sm font-semibold">Milestones</h4>
                  <ul className="mt-2 space-y-1 text-xs text-slate-600">
                    {selectedStartup.milestones.length ? (
                      selectedStartup.milestones.map((m, idx) => (
                        <li key={idx}>• {m.date} — {m.text}</li>
                      ))
                    ) : (
                      <li className="text-slate-400">No milestones yet. Encourage founders to add progress logs.</li>
                    )}
                  </ul>
                </div>

                <div className="mt-3">
                  <h4 className="text-sm font-semibold">Invite Investors</h4>
                  <div className="flex flex-col gap-2 mt-2">
                    {investors.map((inv) => (
                      <div key={inv.id} className="flex items-center justify-between">
                        <div className="text-sm">{inv.name} <span className="text-xs text-slate-500">({inv.type})</span></div>
                        <div className="flex gap-2">
                          <button className="px-2 py-1 text-sm border rounded" onClick={() => connectInvestor(selectedStartup, inv)}>Connect</button>
                          <button className="px-2 py-1 text-sm bg-white border rounded" onClick={() => { setSelectedStartup(selectedStartup); setShowScheduleModal(true); }}>Schedule Meet</button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-3">
                  <h4 className="text-sm font-semibold">Team Builder</h4>
                  <p className="text-xs text-slate-500">Post required skills and invite collaborators.</p>
                  <div className="mt-2 flex gap-2">
                    <input className="flex-1 border rounded px-2 py-1 text-sm" placeholder="Skills needed, e.g. Backend, Designer" value={teamSkills} onChange={(e) => setTeamSkills(e.target.value)} />
                    <button className="px-3 py-1 bg-indigo-600 text-white rounded text-sm" onClick={() => alert(`Posted need: ${teamSkills} (mock)`)}>Post</button>
                  </div>
                </div>

              </div>
            ) : (
              <div className="text-slate-500">Select a startup to see details, milestones, invite investors, and build a team.</div>
            )}

          </div>

          <div className="mt-4 bg-white p-4 rounded shadow">
            <h3 className="font-semibold">Activity Feed</h3>
            <div className="mt-2 text-xs text-slate-600 space-y-2">
              {connectionLog.length === 0 && <div className="text-slate-400">No activity yet.</div>}
              {connectionLog.slice().reverse().map((c, idx) => (
                <div key={idx} className="border rounded p-2">
                  {c.type === "pitch" && <div>Pitch submitted: <strong>{c.startup}</strong> at {new Date(c.time).toLocaleString()}</div>}
                  {c.type === "connect" && <div>Connected <strong>{c.startup}</strong> with <strong>{c.investor}</strong></div>}
                  {c.type === "meet" && <div>Meet scheduled for <strong>{c.startup}</strong> on {c.date} ({(c.attendees || []).length} attendees)</div>}
                </div>
              ))}
            </div>
          </div>
        </aside>
      </main>

      {/* Pitch Modal */}
      {showPitchModal && selectedStartup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white rounded shadow-lg w-11/12 max-w-2xl p-6">
            <h3 className="font-semibold text-lg">Create Pitch for {selectedStartup.name}</h3>
            <p className="text-xs text-slate-500">Tip: keep it <strong>30–60s</strong> for investor attention.</p>

            <textarea
              className="w-full border rounded mt-3 p-2 h-32"
              value={pitchText}
              onChange={(e) => setPitchText(e.target.value)}
            />

            <div className="mt-3 flex gap-2">
              <input className="border rounded px-2 py-1 text-sm flex-1" placeholder="Attach one-pager or deck (URL)" />
              <input type="file" className="text-sm" />
            </div>

            <div className="mt-4 flex justify-end gap-2">
              <button className="px-3 py-1 border rounded" onClick={() => setShowPitchModal(false)}>Cancel</button>
              <button className="px-3 py-1 bg-indigo-600 text-white rounded" onClick={submitPitch}>Submit Pitch</button>
            </div>
          </div>
        </div>
      )}

      {/* Schedule Modal */}
      {showScheduleModal && selectedStartup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white rounded shadow-lg w-11/12 max-w-md p-6">
            <h3 className="font-semibold">Schedule Pitch Meet for {selectedStartup.name}</h3>
            <label className="block text-xs text-slate-600 mt-2">Date & time</label>
            <input className="w-full border rounded px-2 py-1 text-sm mt-1" type="datetime-local" value={meetDate} onChange={(e) => setMeetDate(e.target.value)} />

            <label className="block text-xs text-slate-600 mt-2">Add attendees (comma separated or add one-by-one)</label>
            <div className="flex gap-2 mt-1">
              <input id="att" className="flex-1 border rounded px-2 py-1 text-sm" placeholder="Add name and press +" onKeyDown={(e) => { if (e.key === 'Enter') { addAttendee(e.currentTarget.value); e.currentTarget.value = ''; } }} />
              <button className="px-3 py-1 bg-indigo-600 text-white rounded text-sm" onClick={() => { const el = document.getElementById('att'); if (el) { const v = el.value; addAttendee(v); el.value = ''; } }}>+</button>
            </div>

            <div className="mt-2 text-xs text-slate-600">Attendees: {attendees.join(', ') || 'none'}</div>

            <div className="mt-4 flex justify-end gap-2">
              <button className="px-3 py-1 border rounded" onClick={() => setShowScheduleModal(false)}>Cancel</button>
              <button className="px-3 py-1 bg-indigo-600 text-white rounded" onClick={scheduleMeet}>Schedule</button>
            </div>
          </div>
        </div>
      )}

      <footer className="max-w-6xl mx-auto mt-8 text-center text-sm text-slate-500">StartupConnect — demo UI • Not a production app</footer>
    </div>
  );
}
