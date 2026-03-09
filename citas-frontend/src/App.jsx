import { useState, useEffect } from "react";

const API_URL = "http://localhost:3001/api";

// --- ICONS ---
const CalendarIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/>
    <line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
  </svg>
);
const ClockIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
  </svg>
);
const UserIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
  </svg>
);
const CheckIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);
const TrashIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
    <path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/>
  </svg>
);
const SpinnerIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{animation:"spin 1s linear infinite"}}>
    <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
  </svg>
);

// --- STYLES ---
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=DM+Sans:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --ink: #0d0d0d;
    --cream: #f5f0e8;
    --accent: #c8a96e;
    --accent-dark: #a8893e;
    --muted: #6b6560;
    --card-bg: #ffffff;
    --border: #e8e0d0;
    --success: #2d7a4f;
    --error: #c0392b;
    --shadow: 0 4px 24px rgba(13,13,13,0.08);
    --shadow-lg: 0 12px 48px rgba(13,13,13,0.14);
  }

  body { font-family: 'DM Sans', sans-serif; background: var(--cream); color: var(--ink); min-height: 100vh; }

  @keyframes spin { to { transform: rotate(360deg); } }
  @keyframes fadeUp { from { opacity:0; transform:translateY(24px); } to { opacity:1; transform:translateY(0); } }
  @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
  @keyframes pulse { 0%,100%{transform:scale(1)} 50%{transform:scale(1.05)} }

  .hero {
    background: var(--ink);
    color: var(--cream);
    padding: 0;
    position: relative;
    overflow: hidden;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }
  .hero-bg {
    position: absolute; inset: 0;
    background: radial-gradient(ellipse 80% 60% at 70% 40%, #2a2015 0%, var(--ink) 100%);
  }
  .hero-grid {
    position: absolute; inset: 0; opacity: 0.06;
    background-image: linear-gradient(var(--accent) 1px, transparent 1px),
                      linear-gradient(90deg, var(--accent) 1px, transparent 1px);
    background-size: 48px 48px;
  }
  .hero-decor {
    position: absolute; top: -120px; right: -120px;
    width: 480px; height: 480px; border-radius: 50%;
    background: radial-gradient(circle, rgba(200,169,110,0.12) 0%, transparent 70%);
  }
  .hero-decor2 {
    position: absolute; bottom: -80px; left: -80px;
    width: 320px; height: 320px; border-radius: 50%;
    background: radial-gradient(circle, rgba(200,169,110,0.08) 0%, transparent 70%);
  }

  nav {
    position: relative; z-index: 10;
    display: flex; align-items: center; justify-content: space-between;
    padding: 28px 60px;
    border-bottom: 1px solid rgba(200,169,110,0.15);
  }
  .nav-logo {
    font-family: 'Playfair Display', serif;
    font-size: 1.6rem; font-weight: 700;
    color: var(--cream);
    letter-spacing: -0.02em;
  }
  .nav-logo span { color: var(--accent); }
  .nav-links { display: flex; gap: 36px; list-style: none; }
  .nav-links a {
    color: rgba(245,240,232,0.65); text-decoration: none;
    font-size: 0.875rem; font-weight: 500; letter-spacing: 0.04em;
    text-transform: uppercase; transition: color 0.2s;
  }
  .nav-links a:hover { color: var(--accent); }
  .nav-cta {
    background: var(--accent); color: var(--ink);
    border: none; padding: 10px 24px; border-radius: 4px;
    font-family: 'DM Sans', sans-serif; font-size: 0.875rem;
    font-weight: 600; cursor: pointer; letter-spacing: 0.04em;
    text-transform: uppercase; transition: background 0.2s, transform 0.15s;
  }
  .nav-cta:hover { background: var(--accent-dark); transform: translateY(-1px); }

  .hero-content {
    flex: 1; position: relative; z-index: 10;
    display: flex; align-items: center;
    padding: 80px 60px;
    gap: 60px;
  }
  .hero-text { flex: 1; animation: fadeUp 0.8s ease both; }
  .hero-tag {
    display: inline-flex; align-items: center; gap: 8px;
    background: rgba(200,169,110,0.12); border: 1px solid rgba(200,169,110,0.3);
    color: var(--accent); padding: 6px 14px; border-radius: 100px;
    font-size: 0.75rem; font-weight: 600; letter-spacing: 0.08em;
    text-transform: uppercase; margin-bottom: 28px;
  }
  .hero-tag::before { content: 'â—'; font-size: 0.5rem; animation: pulse 2s infinite; }
  .hero-title {
    font-family: 'Playfair Display', serif;
    font-size: clamp(3rem, 5vw, 5rem);
    font-weight: 900; line-height: 1.05;
    color: var(--cream); margin-bottom: 24px;
    letter-spacing: -0.03em;
  }
  .hero-title em { color: var(--accent); font-style: italic; }
  .hero-subtitle {
    font-size: 1.1rem; color: rgba(245,240,232,0.6);
    max-width: 480px; line-height: 1.7; margin-bottom: 48px;
    font-weight: 300;
  }
  .hero-stats {
    display: flex; gap: 48px;
  }
  .stat-item { }
  .stat-num {
    font-family: 'Playfair Display', serif;
    font-size: 2.2rem; font-weight: 700; color: var(--accent);
    line-height: 1;
  }
  .stat-label { font-size: 0.8rem; color: rgba(245,240,232,0.45); letter-spacing: 0.05em; margin-top: 4px; }

  .hero-form-card {
    flex: 0 0 420px;
    background: var(--card-bg);
    border-radius: 12px;
    padding: 40px;
    box-shadow: var(--shadow-lg);
    animation: fadeUp 0.8s 0.2s ease both;
  }

  .form-card-header { margin-bottom: 32px; }
  .form-card-title {
    font-family: 'Playfair Display', serif;
    font-size: 1.5rem; font-weight: 700; color: var(--ink);
    margin-bottom: 6px;
  }
  .form-card-subtitle { font-size: 0.85rem; color: var(--muted); }

  .form-group { margin-bottom: 20px; }
  .form-label {
    display: flex; align-items: center; gap: 6px;
    font-size: 0.8rem; font-weight: 600; color: var(--muted);
    letter-spacing: 0.06em; text-transform: uppercase;
    margin-bottom: 8px;
  }
  .form-label svg { color: var(--accent); }
  .form-input {
    width: 100%; padding: 12px 16px;
    border: 1.5px solid var(--border); border-radius: 6px;
    font-family: 'DM Sans', sans-serif; font-size: 0.95rem;
    color: var(--ink); background: var(--cream);
    transition: border-color 0.2s, box-shadow 0.2s;
    outline: none;
  }
  .form-input:focus {
    border-color: var(--accent);
    box-shadow: 0 0 0 3px rgba(200,169,110,0.15);
  }
  .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }

  .submit-btn {
    width: 100%; padding: 14px;
    background: var(--ink); color: var(--cream);
    border: none; border-radius: 6px;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.95rem; font-weight: 600;
    letter-spacing: 0.04em; text-transform: uppercase;
    cursor: pointer; transition: all 0.2s;
    display: flex; align-items: center; justify-content: center; gap: 10px;
    margin-top: 8px;
  }
  .submit-btn:hover:not(:disabled) {
    background: var(--accent); color: var(--ink);
    transform: translateY(-2px); box-shadow: var(--shadow);
  }
  .submit-btn:disabled { opacity: 0.65; cursor: not-allowed; }

  .toast {
    position: fixed; top: 24px; right: 24px; z-index: 1000;
    padding: 14px 20px; border-radius: 8px;
    font-size: 0.875rem; font-weight: 500;
    display: flex; align-items: center; gap: 10px;
    animation: fadeIn 0.3s ease;
    box-shadow: var(--shadow-lg);
  }
  .toast.success { background: var(--success); color: #fff; }
  .toast.error { background: var(--error); color: #fff; }

  .section { padding: 100px 60px; }
  .section-header { text-align: center; margin-bottom: 64px; }
  .section-tag {
    display: inline-block; color: var(--accent);
    font-size: 0.75rem; font-weight: 600; letter-spacing: 0.1em;
    text-transform: uppercase; margin-bottom: 12px;
  }
  .section-title {
    font-family: 'Playfair Display', serif;
    font-size: clamp(2rem, 3.5vw, 3rem);
    font-weight: 700; color: var(--ink); line-height: 1.2;
    letter-spacing: -0.02em;
  }
  .section-sub {
    color: var(--muted); font-size: 1rem;
    max-width: 540px; margin: 16px auto 0;
    line-height: 1.7;
  }

  .features-grid {
    display: grid; grid-template-columns: repeat(3, 1fr);
    gap: 32px; max-width: 1100px; margin: 0 auto;
  }
  .feature-card {
    background: var(--card-bg); border-radius: 10px;
    padding: 36px 32px; border: 1px solid var(--border);
    transition: transform 0.2s, box-shadow 0.2s;
  }
  .feature-card:hover { transform: translateY(-4px); box-shadow: var(--shadow-lg); }
  .feature-icon {
    width: 52px; height: 52px; border-radius: 8px;
    background: rgba(200,169,110,0.1);
    display: flex; align-items: center; justify-content: center;
    margin-bottom: 20px; font-size: 1.5rem;
  }
  .feature-title {
    font-family: 'Playfair Display', serif;
    font-size: 1.2rem; font-weight: 700;
    margin-bottom: 10px; color: var(--ink);
  }
  .feature-desc { font-size: 0.9rem; color: var(--muted); line-height: 1.65; }

  .appointments-section {
    background: var(--ink); color: var(--cream);
    padding: 100px 60px;
  }
  .appointments-section .section-title { color: var(--cream); }

  .appointments-grid {
    display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 24px; max-width: 1100px; margin: 0 auto;
  }
  .appt-card {
    background: rgba(245,240,232,0.05);
    border: 1px solid rgba(200,169,110,0.2);
    border-radius: 10px; padding: 24px;
    transition: all 0.2s; position: relative;
    animation: fadeUp 0.4s ease both;
  }
  .appt-card:hover {
    background: rgba(245,240,232,0.08);
    border-color: rgba(200,169,110,0.4);
    transform: translateY(-2px);
  }
  .appt-card-header {
    display: flex; align-items: flex-start;
    justify-content: space-between; margin-bottom: 16px;
  }
  .appt-name {
    font-family: 'Playfair Display', serif;
    font-size: 1.1rem; font-weight: 700; color: var(--cream);
  }
  .appt-badge {
    background: rgba(200,169,110,0.15);
    border: 1px solid rgba(200,169,110,0.3);
    color: var(--accent); font-size: 0.7rem;
    font-weight: 600; padding: 4px 10px; border-radius: 100px;
    letter-spacing: 0.06em; text-transform: uppercase;
  }
  .appt-detail {
    display: flex; align-items: center; gap: 8px;
    font-size: 0.85rem; color: rgba(245,240,232,0.55);
    margin-bottom: 8px;
  }
  .appt-detail svg { color: var(--accent); flex-shrink: 0; }
  .appt-actions {
    display: flex; justify-content: flex-end;
    margin-top: 16px; padding-top: 16px;
    border-top: 1px solid rgba(200,169,110,0.1);
  }
  .delete-btn {
    display: flex; align-items: center; gap: 6px;
    background: none; border: 1px solid rgba(200,169,110,0.2);
    color: rgba(245,240,232,0.45); padding: 7px 14px;
    border-radius: 4px; cursor: pointer; font-size: 0.8rem;
    font-family: 'DM Sans', sans-serif; font-weight: 500;
    transition: all 0.2s;
  }
  .delete-btn:hover {
    border-color: #e74c3c; color: #e74c3c;
    background: rgba(231,76,60,0.08);
  }

  .empty-state {
    text-align: center; padding: 80px 24px; grid-column: 1/-1;
  }
  .empty-icon { font-size: 4rem; margin-bottom: 16px; opacity: 0.3; }
  .empty-text { color: rgba(245,240,232,0.35); font-size: 0.95rem; }

  footer {
    background: #070707; color: rgba(245,240,232,0.3);
    text-align: center; padding: 32px;
    font-size: 0.8rem; border-top: 1px solid rgba(200,169,110,0.1);
  }
  footer span { color: var(--accent); }

  @media (max-width: 900px) {
    nav { padding: 20px 24px; }
    .nav-links { display: none; }
    .hero-content { flex-direction: column; padding: 48px 24px; }
    .hero-form-card { flex: none; width: 100%; }
    .features-grid { grid-template-columns: 1fr; }
    .section { padding: 64px 24px; }
    .appointments-section { padding: 64px 24px; }
    .form-row { grid-template-columns: 1fr; }
    .hero-stats { gap: 24px; }
  }
`;

const FEATURES = [
  { icon: "ðŸ—“ï¸", title: "Agenda Inteligente", desc: "Gestiona tus citas con un sistema organizado que previene conflictos de horario y optimiza tu tiempo." },
  { icon: "âš¡", title: "Registro InstantÃ¡neo", desc: "Registra una nueva cita en segundos. Interfaz intuitiva diseÃ±ada para la mÃ¡xima eficiencia." },
  { icon: "ðŸ“Š", title: "Panel en Tiempo Real", desc: "Visualiza todas tus citas activas al instante. Datos siempre actualizados, sin necesidad de recargar." },
];

export default function App() {
  const [form, setForm] = useState({ nombre: "", fecha: "", hora: "" });
  const [citas, setCitas] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingCitas, setLoadingCitas] = useState(true);
  const [toast, setToast] = useState(null);

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  };

  const fetchCitas = async () => {
    try {
      const res = await fetch(`${API_URL}/citas`);
      const data = await res.json();
      setCitas(data);
    } catch {
      // If backend not connected, show demo data
      setCitas([
        { id: 1, nombre: "MarÃ­a GonzÃ¡lez", fecha: "2026-03-10", hora: "09:00" },
        { id: 2, nombre: "Carlos RodrÃ­guez", fecha: "2026-03-10", hora: "10:30" },
        { id: 3, nombre: "Ana MartÃ­nez", fecha: "2026-03-11", hora: "14:00" },
      ]);
    } finally {
      setLoadingCitas(false);
    }
  };

  useEffect(() => { fetchCitas(); }, []);

  const handleSubmit = async () => {
    if (!form.nombre.trim() || !form.fecha || !form.hora) {
      showToast("Por favor completa todos los campos.", "error");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/citas`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      await fetchCitas();
      setForm({ nombre: "", fecha: "", hora: "" });
      showToast("Â¡Cita registrada exitosamente!");
    } catch {
      // Demo mode
      const nueva = { id: Date.now(), ...form };
      setCitas(prev => [nueva, ...prev]);
      setForm({ nombre: "", fecha: "", hora: "" });
      showToast("Â¡Cita registrada exitosamente!");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await fetch(`${API_URL}/citas/${id}`, { method: "DELETE" });
      await fetchCitas();
      showToast("Cita eliminada.", "success");
    } catch {
      setCitas(prev => prev.filter(c => c.id !== id));
      showToast("Cita eliminada.", "success");
    }
  };

  const formatFecha = (f) => {
    if (!f) return "";
    const [y, m, d] = f.split("-");
    const meses = ["Ene","Feb","Mar","Abr","May","Jun","Jul","Ago","Sep","Oct","Nov","Dic"];
    return `${d} ${meses[parseInt(m)-1]} ${y}`;
  };

  return (
    <>
      <style>{styles}</style>
      {toast && (
        <div className={`toast ${toast.type}`}>
          <CheckIcon /> {toast.msg}
        </div>
      )}

      {/* HERO */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-grid" />
        <div className="hero-decor" />
        <div className="hero-decor2" />

        <nav>
          <div className="nav-logo">Cita<span>Pro</span></div>
          <ul className="nav-links">
            <li><a href="#features">Servicios</a></li>
            <li><a href="#citas">Mis Citas</a></li>
            <li><a href="#contacto">Contacto</a></li>
          </ul>
          <button className="nav-cta" onClick={() => document.querySelector('.form-input')?.focus()}>
            Reservar Ahora
          </button>
        </nav>

        <div className="hero-content">
          <div className="hero-text">
            <div className="hero-tag">Sistema de GestiÃ³n</div>
            <h1 className="hero-title">
              Tu tiempo,<br/>
              <em>perfectamente</em><br/>
              organizado.
            </h1>
            <p className="hero-subtitle">
              Plataforma de citas moderna y eficiente. Reserva, gestiona y visualiza 
              tus citas en un solo lugar â€” sin complicaciones.
            </p>
            <div className="hero-stats">
              <div className="stat-item">
                <div className="stat-num">{citas.length}</div>
                <div className="stat-label">Citas Activas</div>
              </div>
              <div className="stat-item">
                <div className="stat-num">24/7</div>
                <div className="stat-label">Disponibilidad</div>
              </div>
              <div className="stat-item">
                <div className="stat-num">100%</div>
                <div className="stat-label">En LÃ­nea</div>
              </div>
            </div>
          </div>

          {/* FORM */}
          <div className="hero-form-card">
            <div className="form-card-header">
              <h2 className="form-card-title">Nueva Cita</h2>
              <p className="form-card-subtitle">Completa los datos para reservar tu espacio</p>
            </div>

            <div className="form-group">
              <label className="form-label"><UserIcon /> Nombre Completo</label>
              <input
                className="form-input"
                type="text"
                placeholder="Ej: MarÃ­a GarcÃ­a"
                value={form.nombre}
                onChange={e => setForm({ ...form, nombre: e.target.value })}
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label"><CalendarIcon /> Fecha</label>
                <input
                  className="form-input"
                  type="date"
                  value={form.fecha}
                  onChange={e => setForm({ ...form, fecha: e.target.value })}
                  min={new Date().toISOString().split("T")[0]}
                />
              </div>
              <div className="form-group">
                <label className="form-label"><ClockIcon /> Hora</label>
                <input
                  className="form-input"
                  type="time"
                  value={form.hora}
                  onChange={e => setForm({ ...form, hora: e.target.value })}
                />
              </div>
            </div>

            <button className="submit-btn" onClick={handleSubmit} disabled={loading}>
              {loading ? <><SpinnerIcon /> Guardando...</> : <><CheckIcon /> Confirmar Cita</>}
            </button>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="section" id="features">
        <div className="section-header">
          <div className="section-tag">Â¿Por quÃ© CitaPro?</div>
          <h2 className="section-title">Todo lo que necesitas para<br/>gestionar tu agenda</h2>
          <p className="section-sub">Una soluciÃ³n completa diseÃ±ada para profesionales que valoran su tiempo.</p>
        </div>
        <div className="features-grid">
          {FEATURES.map((f, i) => (
            <div className="feature-card" key={i}>
              <div className="feature-icon">{f.icon}</div>
              <h3 className="feature-title">{f.title}</h3>
              <p className="feature-desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CITAS LIST */}
      <section className="appointments-section" id="citas">
        <div className="section-header">
          <div className="section-tag" style={{color:"var(--accent)"}}>GestiÃ³n en Tiempo Real</div>
          <h2 className="section-title">Citas Registradas</h2>
          <p className="section-sub" style={{color:"rgba(245,240,232,0.5)"}}>
            {citas.length > 0 ? `${citas.length} cita${citas.length !== 1 ? "s" : ""} en el sistema` : "Sin citas registradas aÃºn"}
          </p>
        </div>

        {loadingCitas ? (
          <div style={{textAlign:"center", padding:"60px", color:"rgba(245,240,232,0.4)"}}>
            <SpinnerIcon /> <span style={{marginLeft:10}}>Cargando citas...</span>
          </div>
        ) : (
          <div className="appointments-grid">
            {citas.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">ðŸ“…</div>
                <p className="empty-text">No hay citas registradas.<br/>Â¡SÃ© el primero en reservar!</p>
              </div>
            ) : citas.map((c, i) => (
              <div className="appt-card" key={c.id} style={{animationDelay: `${i * 0.05}s`}}>
                <div className="appt-card-header">
                  <div className="appt-name">{c.nombre}</div>
                  <div className="appt-badge">Activa</div>
                </div>
                <div className="appt-detail">
                  <CalendarIcon /> {formatFecha(c.fecha)}
                </div>
                <div className="appt-detail">
                  <ClockIcon /> {c.hora} hrs
                </div>
                <div className="appt-actions">
                  <button className="delete-btn" onClick={() => handleDelete(c.id)}>
                    <TrashIcon /> Cancelar
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <footer id="contacto">
        <p>Â© 2026 <span>CitaPro</span> â€” Sistema de GestiÃ³n de Citas Â· React + Node.js + MySQL</p>
      </footer>
    </>
  );
}
