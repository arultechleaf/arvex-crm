"use client";

import { useEffect, useState } from "react";

const empty = { name: "", phone: "", business: "", website: "", status: "New", value: "", follow: "", need: "", notes: "" };
const statuses = ["New", "Follow-up", "Won", "Lost"];

export default function Home() {
  const [clients, setClients] = useState([]);
  const [form, setForm] = useState(empty);
  const [search, setSearch] = useState("");
  const [msg, setMsg] = useState("Hi, this is Arvex Technologies. We build websites and mobile apps for small businesses. Reply here for price and details.");
  const [checkUrl, setCheckUrl] = useState("");
  const [checkResult, setCheckResult] = useState("");

  useEffect(() => {
    try { setClients(JSON.parse(localStorage.getItem("arvexClients") || "[]")); } catch {}
  }, []);

  const save = (list) => { setClients(list); localStorage.setItem("arvexClients", JSON.stringify(list)); };
  const today = new Date().toISOString().slice(0, 10);
  const won = clients.filter((c) => c.status === "Won");

  const addClient = (e) => { e.preventDefault(); save([{ id: Date.now(), ...form }, ...clients]); setForm(empty); };
  const cycle = (id) => save(clients.map((c) => c.id === id ? { ...c, status: statuses[(statuses.indexOf(c.status) + 1) % statuses.length] } : c));
  const del = (id) => { if (confirm("Delete this client?")) save(clients.filter((c) => c.id !== id)); };
  const wa = (phone, text) => `https://wa.me/${String(phone).replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;

  const checkSite = async () => {
    let u = checkUrl.trim(); if (!u) return;
    if (!u.startsWith("http")) u = "https://" + u;
    setCheckResult("Checking...");
    try { await fetch(u, { mode: "no-cors" }); setCheckResult(`✅ Website opens: ${u} — Google check: https://www.google.com/search?q=site:${u.replace("https://", "")}`); }
    catch { setCheckResult("❌ Website did not open. It may be down or slow."); }
  };

  const shown = clients.filter((c) => JSON.stringify(c).toLowerCase().includes(search.toLowerCase()));

  return (
    <>
      <header><h1>Arvex CRM</h1><p>Clients · Follow-ups · Sales · Marketing — Arvex Technologies</p></header>
      <main>
        <section className="stats">
          <div className="stat"><b>{clients.length}</b>Clients</div>
          <div className="stat"><b>{clients.filter((c) => c.follow === today).length}</b>Follow-up Today</div>
          <div className="stat"><b>{won.length}</b>Sales Won</div>
          <div className="stat"><b>₹{won.reduce((a, c) => a + (+c.value || 0), 0).toLocaleString("en-IN")}</b>Sales Value</div>
        </section>
        <section className="card"><h2>Add Client</h2>
          <form onSubmit={addClient}><div className="grid">
            <input placeholder="Client name *" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <input placeholder="Phone / WhatsApp *" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            <input placeholder="Business name" value={form.business} onChange={(e) => setForm({ ...form, business: e.target.value })} />
            <input placeholder="Website (optional)" value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} />
            <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>{statuses.map((s) => <option key={s}>{s}</option>)}</select>
            <input type="number" placeholder="Sales value ₹" value={form.value} onChange={(e) => setForm({ ...form, value: e.target.value })} />
            <input type="date" value={form.follow} onChange={(e) => setForm({ ...form, follow: e.target.value })} />
            <input placeholder="Need: Website / App / CRM" value={form.need} onChange={(e) => setForm({ ...form, need: e.target.value })} />
          </div><br /><textarea placeholder="Notes" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} /><br /><br /><button>➕ Add Client</button></form>
        </section>
        <section className="card"><h2>Clients</h2>
          <input placeholder="🔍 Search client..." value={search} onChange={(e) => setSearch(e.target.value)} />
          {shown.map((c) => (
            <div className="client" key={c.id}><b>{c.name}</b> <span className="badge">{c.status}</span><br />{c.business} · {c.phone}<br />Need: {c.need} · Value: ₹{c.value || 0} · Follow-up: {c.follow || "-"}<br />{c.notes}
              <div className="row" style={{ marginTop: 8 }}>
                <a href={wa(c.phone, `Hi ${c.name}, this is Arvex Technologies.`)} target="_blank">WhatsApp</a>
                <a href={`tel:${c.phone}`}>Call</a>
                <button className="gray" onClick={() => cycle(c.id)}>Next Status</button>
                <button className="red" onClick={() => del(c.id)}>Delete</button>
              </div>
            </div>
          ))}
          {!shown.length && <p>No clients yet. Add your first client above.</p>}
        </section>
        <section className="card"><h2>Marketing</h2><p>Ready WhatsApp message for clients:</p>
          <textarea rows="3" value={msg} onChange={(e) => setMsg(e.target.value)} /><br /><br />
          <button className="green" onClick={() => clients.length ? window.open(wa(clients[0].phone, msg), "_blank") : alert("Add a client first")}>Send on WhatsApp to First Client</button>
        </section>
        <section className="card"><h2>Website Check</h2>
          <div className="grid"><input placeholder="example.com" value={checkUrl} onChange={(e) => setCheckUrl(e.target.value)} /><button onClick={checkSite}>Check Website</button></div>
          <p>{checkResult}</p>
        </section>
      </main>
    </>
  );
}
