import { useState, useEffect, useRef, useCallback } from "react";
import {
  Shield, Eye, BarChart3, FileCheck, Users, Building2, MapPin, Calculator,
  ChevronRight, ChevronDown, Menu, X, ArrowRight, CheckCircle2, XCircle,
  Clock, AlertTriangle, TrendingUp, FileText, MessageSquare, Camera,
  Layers, Search, Star, Award, Zap, Globe, Phone, Mail, Send,
  Layout, PieChart, Calendar, Bell, Lock, Cpu, FolderOpen, ClipboardCheck,
  Hammer, Ruler, Truck, Package, Home, Landmark, PenTool, Briefcase,
  ChevronLeft, ExternalLink, Play, Target, Workflow, CircleDot,
  BookOpen, HeartHandshake, Sparkles, ScanLine, Bot, BrainCircuit,
  Wallet, CreditCard, ArrowUpRight, ArrowDownRight, Receipt, Banknote,
  DollarSign, ShieldCheck, TreePine, Wrench, Paintbrush, Droplets,
  Activity, GitBranch, Settings, UserCheck, Store, BadgeCheck,
  CircleAlert, TrendingDown, Gauge, Scan, Binary, SquareStack
} from "lucide-react";

/* ═══════════════════════════════════════════
   KOMA EXPERTISE V2 — SITE PUBLIC COMPLET
   ═══════════════════════════════════════════ */

// ─── DESIGN TOKENS ───
const K = {
  blue: "#18B7D2", blueDark: "#0E8FA6",
  green: "#6BC0AA", greenDark: "#4FA08B",
  night: "#0F172A", nightAlt: "#1A1A2E",
  gray: "#64748B", grayLight: "#94A3B8",
  bg: "#F8FAFC", bgAlt: "#F1F5F9",
  white: "#FFFFFF",
  violet: "#7C3AED",
  orange: "#F59E0B",
  success: "#10B981",
  danger: "#EF4444",
  ceyna: "#2563EB",
};

// ─── NAV ───
const NAV = [
  { id: "accueil", label: "Accueil" },
  { id: "pourquoi", label: "Pourquoi KOMA" },
  { id: "parcours", label: "Parcours client" },
  { id: "plateforme", label: "Plateforme" },
  { id: "financement", label: "Financement" },
  { id: "solutions", label: "Solutions" },
  { id: "partenaires", label: "Partenaires" },
  { id: "cas", label: "Cas d'usage" },
  { id: "contact", label: "Contact" },
];

// ─── SHARED COMPONENTS ───
const Badge = ({ children, color = K.blue, bg: bgc }) => (
  <span style={{
    display: "inline-block", padding: "4px 14px", borderRadius: 20,
    fontSize: 11.5, fontWeight: 700, letterSpacing: 0.6,
    background: bgc || `${color}18`, color,
    textTransform: "uppercase",
  }}>{children}</span>
);

const Btn = ({ children, variant = "primary", onClick, style: s, icon }) => {
  const base = {
    display: "inline-flex", alignItems: "center", gap: 8, border: "none",
    borderRadius: 12, fontWeight: 700, fontSize: 14.5, cursor: "pointer",
    padding: "14px 28px", transition: "all .25s ease",
    fontFamily: "'DM Sans', sans-serif", letterSpacing: -0.2,
  };
  const v = {
    primary: { ...base, background: `linear-gradient(135deg, ${K.blue} 0%, ${K.blueDark} 100%)`, color: "#fff", boxShadow: `0 4px 20px ${K.blue}35` },
    secondary: { ...base, background: K.white, color: K.night, border: `1.5px solid #E2E8F0`, boxShadow: "0 2px 8px rgba(0,0,0,.04)" },
    dark: { ...base, background: K.night, color: "#fff" },
    ghost: { ...base, background: "transparent", color: K.blue, padding: "8px 4px" },
    outline: { ...base, background: "transparent", border: `1.5px solid ${K.blue}40`, color: K.blue },
    ceyna: { ...base, background: `linear-gradient(135deg, ${K.ceyna}, #1D4ED8)`, color: "#fff", boxShadow: `0 4px 20px ${K.ceyna}30` },
  };
  return <button style={{ ...v[variant], ...s }} onClick={onClick}>{children}{icon !== null ? (icon || <ArrowRight size={15} />) : null}</button>;
};

const SectionWrap = ({ children, bg, style: s, id }) => (
  <section id={id} style={{ padding: "clamp(56px,9vw,96px) clamp(16px,4vw,48px)", background: bg || K.white, ...s }}>
    <div style={{ maxWidth: 1280, margin: "0 auto" }}>{children}</div>
  </section>
);

const STitle = ({ badge, title, sub, light, align = "center" }) => (
  <div style={{ textAlign: align, maxWidth: 760, margin: align === "center" ? "0 auto 52px" : "0 0 52px" }}>
    {badge && <Badge color={light ? K.green : K.blue}>{badge}</Badge>}
    <h2 style={{
      fontSize: "clamp(28px, 4.2vw, 44px)", fontWeight: 800, marginTop: badge ? 14 : 0,
      color: light ? "#fff" : K.night, lineHeight: 1.15, letterSpacing: -0.8,
    }}>{title}</h2>
    {sub && <p style={{ fontSize: 16.5, color: light ? "rgba(255,255,255,.6)" : K.gray, marginTop: 14, lineHeight: 1.7 }}>{sub}</p>}
  </div>
);

const Kard = ({ children, style: s, hover }) => (
  <div style={{
    background: K.white, borderRadius: 18, padding: 28,
    boxShadow: "0 1px 3px rgba(0,0,0,.05), 0 8px 28px rgba(0,0,0,.03)",
    border: "1px solid #E8ECF0", transition: "all .3s ease", ...s,
  }}>{children}</div>
);

const GlassCard = ({ children, style: s }) => (
  <div style={{
    background: "rgba(255,255,255,.05)", backdropFilter: "blur(12px)",
    borderRadius: 16, border: "1px solid rgba(255,255,255,.08)",
    padding: 24, ...s,
  }}>{children}</div>
);

const IconBox = ({ icon, color = K.blue, size = 48 }) => (
  <div style={{
    width: size, height: size, borderRadius: size * 0.28,
    background: `linear-gradient(135deg, ${color}15, ${color}08)`,
    display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
  }}>{icon}</div>
);

// ─── ENHANCED DASHBOARD MOCKUP ───
const DashboardMockupV2 = () => {
  const mods = [
    { l: "Budget prévu", v: "32.8M", u: "FCFA", c: K.blue },
    { l: "Budget engagé", v: "18.2M", u: "FCFA", c: K.orange },
    { l: "Budget payé", v: "12.6M", u: "FCFA", c: K.success },
    { l: "Prochain décaiss.", v: "2.4M", u: "FCFA", c: K.ceyna },
  ];
  return (
    <div style={{
      background: K.white, borderRadius: 22, overflow: "hidden",
      boxShadow: "0 30px 80px rgba(0,0,0,.18), 0 4px 20px rgba(0,0,0,.08)",
      border: "1px solid #E2E8F0", maxWidth: 560, width: "100%",
    }}>
      {/* Topbar */}
      <div style={{ background: K.night, padding: "11px 18px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 24, height: 24, borderRadius: 7, background: `linear-gradient(135deg, ${K.blue}, ${K.blueDark})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 900, color: "#fff" }}>K</div>
          <span style={{ fontSize: 12, fontWeight: 700, color: "#fff" }}>KOMA</span>
          <span style={{ fontSize: 10, color: "rgba(255,255,255,.4)", marginLeft: 4 }}>Espace Client</span>
        </div>
        <div style={{ display: "flex", gap: 5 }}>
          {["#EF4444", K.orange, K.success].map((c, i) => <div key={i} style={{ width: 9, height: 9, borderRadius: "50%", background: c }} />)}
        </div>
      </div>
      {/* Body */}
      <div style={{ display: "flex", minHeight: 300 }}>
        {/* Sidebar */}
        <div style={{ width: 50, background: "#F8FAFC", borderRight: "1px solid #E8ECF0", padding: "12px 0", display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
          {[Layout, PieChart, Wallet, FileText, Camera, Users, Bell, BrainCircuit].map((I, i) => (
            <div key={i} style={{
              width: 30, height: 30, borderRadius: 8, display: "flex",
              alignItems: "center", justifyContent: "center",
              background: i === 0 ? `${K.blue}15` : "transparent",
            }}><I size={14} color={i === 0 ? K.blue : "#CBD5E1"} /></div>
          ))}
        </div>
        {/* Main */}
        <div style={{ flex: 1, padding: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <div>
              <div style={{ fontSize: 10, fontWeight: 600, color: K.gray, textTransform: "uppercase", letterSpacing: 0.8 }}>Projet actif</div>
              <div style={{ fontSize: 14, fontWeight: 800, color: K.night }}>Villa Nkoabang — Yaoundé</div>
            </div>
            <span style={{ fontSize: 10, fontWeight: 700, color: K.success, background: `${K.success}15`, padding: "3px 10px", borderRadius: 6 }}>Phase 5/8</span>
          </div>
          {/* Budget cards */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 10 }}>
            {mods.map((m, i) => (
              <div key={i} style={{ background: "#F8FAFC", borderRadius: 11, padding: "10px 12px", border: "1px solid #E8ECF0" }}>
                <div style={{ fontSize: 9.5, fontWeight: 600, color: K.gray, marginBottom: 4 }}>{m.l}</div>
                <div style={{ fontSize: 15, fontWeight: 800, color: K.night }}>{m.v} <span style={{ fontSize: 9, fontWeight: 600, color: K.gray }}>{m.u}</span></div>
                <div style={{ height: 3, background: "#E8ECF0", borderRadius: 3, marginTop: 6 }}>
                  <div style={{ height: 3, borderRadius: 3, background: m.c, width: `${[100, 55, 38, 8][i]}%` }} />
                </div>
              </div>
            ))}
          </div>
          {/* Bottom row */}
          <div style={{ display: "flex", gap: 8 }}>
            <div style={{ flex: 1, background: "#F8FAFC", borderRadius: 10, padding: "8px 10px", border: "1px solid #E8ECF0" }}>
              <div style={{ fontSize: 9.5, fontWeight: 600, color: K.gray }}>Documents</div>
              <div style={{ fontSize: 13, fontWeight: 800, color: K.night }}>52 <span style={{ fontSize: 9, color: K.success }}>validés</span></div>
            </div>
            <div style={{ flex: 1, background: "#F8FAFC", borderRadius: 10, padding: "8px 10px", border: "1px solid #E8ECF0" }}>
              <div style={{ fontSize: 9.5, fontWeight: 600, color: K.gray }}>Partenaires</div>
              <div style={{ fontSize: 13, fontWeight: 800, color: K.night }}>7 <span style={{ fontSize: 9, color: K.blue }}>actifs</span></div>
            </div>
            <div style={{ flex: 1, background: `${K.orange}08`, borderRadius: 10, padding: "8px 10px", border: `1px solid ${K.orange}20` }}>
              <div style={{ fontSize: 9.5, fontWeight: 600, color: K.orange }}>Alertes</div>
              <div style={{ fontSize: 13, fontWeight: 800, color: K.night }}>2</div>
            </div>
          </div>
          {/* CEYNA PAY bar */}
          <div style={{ marginTop: 10, background: `${K.ceyna}08`, borderRadius: 10, padding: "8px 12px", border: `1px solid ${K.ceyna}15`, display: "flex", alignItems: "center", gap: 8 }}>
            <Wallet size={13} color={K.ceyna} />
            <span style={{ fontSize: 10, fontWeight: 600, color: K.ceyna }}>CEYNA PAY</span>
            <span style={{ fontSize: 9, color: K.gray, marginLeft: "auto" }}>Prochain décaissement : 2.4M FCFA</span>
          </div>
          {/* Tags */}
          <div style={{ display: "flex", gap: 6, marginTop: 10, flexWrap: "wrap" }}>
            {["Rapports", "GED", "Photos", "Validations", "IA", "Paiements"].map((l, i) => (
              <span key={i} style={{
                fontSize: 9, fontWeight: 600, padding: "4px 9px", borderRadius: 6,
                background: i === 0 ? `${K.blue}12` : "#F1F5F9",
                color: i === 0 ? K.blue : K.gray,
              }}>{l}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════
// MAIN APP
// ═══════════════════════════════════════════
export default function KomaSiteV2() {
  const [page, setPage] = useState("accueil");
  const [mob, setMob] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [projType, setProjType] = useState(0);
  const [pfTab, setPfTab] = useState(0);
  const [sent, setSent] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const h = () => setScrolled(el.scrollTop > 50);
    el.addEventListener("scroll", h);
    return () => el.removeEventListener("scroll", h);
  }, []);

  const go = useCallback((id) => {
    setPage(id); setMob(false);
    ref.current?.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  // ═══ HEADER ═══
  const Header = () => (
    <header style={{
      position: "sticky", top: 0, zIndex: 100,
      background: scrolled ? "rgba(255,255,255,.95)" : "rgba(255,255,255,0)",
      backdropFilter: scrolled ? "blur(20px) saturate(1.2)" : "none",
      borderBottom: scrolled ? "1px solid rgba(226,232,240,.6)" : "1px solid transparent",
      transition: "all .35s", padding: "0 clamp(16px,3.5vw,40px)",
    }}>
      <div style={{ maxWidth: 1320, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 68 }}>
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }} onClick={() => go("accueil")}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: `linear-gradient(135deg, ${K.blue}, ${K.blueDark})`,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 17, fontWeight: 900, color: "#fff", letterSpacing: -0.5,
          }}>K</div>
          <div>
            <div style={{ fontSize: 17, fontWeight: 800, color: scrolled ? K.night : K.night, letterSpacing: -0.5 }}>KOMA</div>
            <div style={{ fontSize: 8, fontWeight: 700, color: K.gray, letterSpacing: 2.5, textTransform: "uppercase", marginTop: -3 }}>Expertise</div>
          </div>
        </div>
        {/* Desktop nav */}
        <nav style={{ display: "flex", gap: 2, alignItems: "center" }} className="kv2-nav">
          {NAV.map(n => (
            <button key={n.id} onClick={() => go(n.id)} style={{
              background: page === n.id ? `${K.blue}08` : "none", border: "none", cursor: "pointer",
              fontSize: 13, fontWeight: page === n.id ? 700 : 500,
              color: page === n.id ? K.blue : K.night,
              padding: "7px 13px", borderRadius: 8,
              fontFamily: "'DM Sans', sans-serif",
            }}>{n.label}</button>
          ))}
        </nav>
        {/* CTA */}
        <div style={{ display: "flex", gap: 8, alignItems: "center" }} className="kv2-cta">
          <Btn variant="outline" onClick={() => go("contact")} style={{ padding: "9px 16px", fontSize: 12.5 }} icon={<Calculator size={13} />}>Analyser un devis</Btn>
          <Btn onClick={() => go("contact")} style={{ padding: "9px 18px", fontSize: 12.5 }}>Démarrer</Btn>
        </div>
        {/* Mobile */}
        <button onClick={() => setMob(!mob)} style={{ display: "none", background: "none", border: "none", cursor: "pointer" }} className="kv2-burger">
          {mob ? <X size={24} color={K.night} /> : <Menu size={24} color={K.night} />}
        </button>
      </div>
      {/* Mobile menu */}
      {mob && (
        <div style={{ position: "absolute", top: 68, left: 0, right: 0, background: K.white, borderBottom: "1px solid #E2E8F0", padding: 16, boxShadow: "0 12px 32px rgba(0,0,0,.1)", zIndex: 99 }}>
          {NAV.map(n => (
            <button key={n.id} onClick={() => go(n.id)} style={{
              display: "block", width: "100%", textAlign: "left",
              background: page === n.id ? `${K.blue}08` : "none",
              border: "none", padding: "12px 16px", borderRadius: 8,
              fontSize: 15, fontWeight: page === n.id ? 700 : 500,
              color: page === n.id ? K.blue : K.night, cursor: "pointer",
              fontFamily: "'DM Sans', sans-serif",
            }}>{n.label}</button>
          ))}
          <div style={{ borderTop: "1px solid #E2E8F0", paddingTop: 12, marginTop: 8, display: "flex", gap: 8 }}>
            <Btn variant="outline" onClick={() => go("contact")} style={{ flex: 1, justifyContent: "center", fontSize: 12.5, padding: "10px 8px" }}>Analyser un devis</Btn>
            <Btn onClick={() => go("contact")} style={{ flex: 1, justifyContent: "center", fontSize: 12.5, padding: "10px 8px" }}>Démarrer</Btn>
          </div>
        </div>
      )}
    </header>
  );

  // ═══ HERO ═══
  const Hero = () => (
    <section style={{
      position: "relative", overflow: "hidden",
      background: `linear-gradient(165deg, ${K.night} 0%, #0c1a3a 50%, ${K.nightAlt} 100%)`,
      padding: "clamp(56px,9vw,100px) clamp(16px,4vw,48px) clamp(48px,8vw,80px)",
    }}>
      {/* Orbs */}
      <div style={{ position: "absolute", top: -200, right: -100, width: 600, height: 600, borderRadius: "50%", background: `radial-gradient(circle, ${K.blue}12, transparent 65%)`, pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: -150, left: -100, width: 500, height: 500, borderRadius: "50%", background: `radial-gradient(circle, ${K.green}10, transparent 65%)`, pointerEvents: "none" }} />
      <div style={{ position: "absolute", top: "30%", left: "50%", width: 300, height: 300, borderRadius: "50%", background: `radial-gradient(circle, ${K.ceyna}06, transparent 65%)`, pointerEvents: "none" }} />

      <div style={{ maxWidth: 1320, margin: "0 auto", position: "relative", zIndex: 2 }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 48, alignItems: "center" }}>
          {/* Left */}
          <div style={{ flex: "1 1 500px", minWidth: 300 }}>
            <Badge color={K.green} bg={`${K.green}18`}>Plateforme de pilotage immobilier à distance</Badge>
            <h1 style={{
              fontSize: "clamp(30px, 4.5vw, 52px)", fontWeight: 900,
              color: "#fff", lineHeight: 1.12, marginTop: 20, letterSpacing: -1.2,
            }}>
              Construire, rénover ou investir en Afrique depuis l'étranger<br />
              <span style={{ background: `linear-gradient(90deg, ${K.blue}, ${K.green})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                avec méthode, visibilité et contrôle.
              </span>
            </h1>
            <p style={{ fontSize: 16.5, color: "rgba(255,255,255,.58)", lineHeight: 1.75, marginTop: 20, maxWidth: 540 }}>
              KOMA Expertise structure votre projet, mobilise des partenaires qualifiés, facilite le financement avec CEYNA PAY et vous donne une plateforme unique pour suivre les coûts, les délais, les documents, les paiements et les décisions.
            </p>
            <div style={{ display: "flex", gap: 12, marginTop: 32, flexWrap: "wrap" }}>
              <Btn onClick={() => go("contact")}>Démarrer mon projet</Btn>
              <Btn variant="secondary" onClick={() => go("plateforme")} style={{ background: "rgba(255,255,255,.07)", border: "1px solid rgba(255,255,255,.12)", color: "#fff" }} icon={<Play size={14} />}>
                Découvrir la plateforme
              </Btn>
            </div>
            {/* Trust line */}
            <div style={{ display: "flex", gap: 24, marginTop: 40, flexWrap: "wrap" }}>
              {[
                { i: <Globe size={15} color={K.blue} />, t: "SAS basée en France" },
                { i: <Wallet size={15} color={K.ceyna} />, t: "Partenaire : CEYNA PAY" },
                { i: <ShieldCheck size={15} color={K.green} />, t: "Partenaires qualifiés" },
                { i: <Users size={15} color={K.green} />, t: "100 techniciens terrain" },
                { i: <Eye size={15} color={K.blue} />, t: "Suivi temps réel" },
                { i: <Receipt size={15} color={K.orange} />, t: "Paiements tracés" },
              ].map((s, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 7 }}>
                  {s.i}<span style={{ fontSize: 12, color: "rgba(255,255,255,.45)", fontWeight: 500 }}>{s.t}</span>
                </div>
              ))}
            </div>
          </div>
          {/* Right */}
          <div style={{ flex: "1 1 440px", minWidth: 300, display: "flex", justifyContent: "center" }}>
            <DashboardMockupV2 />
          </div>
        </div>
      </div>
    </section>
  );

  // ═══ POSITIONING ═══
  const Positioning = () => (
    <SectionWrap bg={K.white}>
      <STitle badge="Positionnement" title={<>KOMA n'est pas une entreprise travaux.<br/>KOMA est votre cockpit de pilotage immobilier.</>} sub="Les partenaires conçoivent, fournissent, exécutent ou contrôlent. KOMA structure le parcours, coordonne les intervenants, centralise les données et sécurise les décisions." />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: 28 }}>
        {/* Does */}
        <div style={{ background: `linear-gradient(135deg, ${K.blue}06, ${K.green}04)`, borderRadius: 22, padding: 32, border: `1px solid ${K.blue}12` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 24 }}>
            <CheckCircle2 size={22} color={K.blue} />
            <h3 style={{ fontSize: 20, fontWeight: 800, color: K.night }}>Ce que KOMA fait</h3>
          </div>
          {[
            "Cadrage du besoin et analyse de faisabilité",
            "Structuration du parcours projet",
            "Mise en relation avec des partenaires qualifiés",
            "Consultation et comparaison des offres",
            "Analyse de devis",
            "Suivi des coûts, délais et paiements",
            "Centralisation documentaire (GED)",
            "Reporting, alertes et coordination",
            "Traçabilité et contrôle qualité",
            "Pilotage à distance via plateforme",
            "Accompagnement financier avec CEYNA PAY",
          ].map((t, i) => (
            <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 11 }}>
              <CheckCircle2 size={15} color={K.success} style={{ marginTop: 3, flexShrink: 0 }} />
              <span style={{ fontSize: 14, color: K.night, lineHeight: 1.5 }}>{t}</span>
            </div>
          ))}
        </div>
        {/* Doesn't */}
        <div style={{ background: K.bg, borderRadius: 22, padding: 32, border: "1px solid #E8ECF0" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 24 }}>
            <XCircle size={22} color={K.gray} />
            <h3 style={{ fontSize: 20, fontWeight: 800, color: K.night }}>Ce que KOMA ne fait pas directement</h3>
          </div>
          {[
            "Ne remplace pas les entreprises travaux",
            "Ne masque pas les responsabilités des partenaires",
            "Ne laisse pas le client seul face au chantier",
            "Ne fonctionne pas sans traçabilité",
            "Ne promet pas sans contrôle technique et financier",
            "Ne se substitue pas à une banque",
            "Ne finance pas directement les projets",
          ].map((t, i) => (
            <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 11 }}>
              <XCircle size={15} color="#CBD5E1" style={{ marginTop: 3, flexShrink: 0 }} />
              <span style={{ fontSize: 14, color: K.gray, lineHeight: 1.5 }}>{t}</span>
            </div>
          ))}
          <div style={{ marginTop: 24, padding: 18, borderRadius: 14, background: `${K.blue}06`, border: `1px solid ${K.blue}15` }}>
            <p style={{ fontSize: 13.5, color: K.blueDark, lineHeight: 1.65, fontWeight: 600 }}>
              Le client garde la décision. KOMA apporte la méthode, le cadre, les partenaires, la plateforme, la traçabilité et le contrôle.
            </p>
          </div>
        </div>
      </div>
    </SectionWrap>
  );

  // ═══ WHY KOMA — 6 PILLARS ═══
  const WhyKoma = () => {
    const pills = [
      { icon: <Users size={22} color={K.blue} />, t: "Interlocuteur unique", d: "Un point d'entrée unique en France coordonne les échanges entre vous, KOMA, l'AMOA, la MOE, la MOEX, les fournisseurs et les partenaires terrain.", c: K.blue },
      { icon: <Award size={22} color={K.green} />, t: "Partenaires sélectionnés", d: "Chaque partenaire est référencé, qualifié, évalué et suivi selon son domaine d'intervention.", c: K.green },
      { icon: <Layout size={22} color={K.violet} />, t: "Plateforme de pilotage", d: "Votre projet est centralisé : documents, coûts, délais, validations, rapports, alertes, paiements et décisions.", c: K.violet },
      { icon: <PieChart size={22} color={K.blue} />, t: "Transparence des coûts", d: "Chaque dépense doit être reliée à un devis, un bon de commande, une facture, une validation et un justificatif.", c: K.blue },
      { icon: <ClipboardCheck size={22} color={K.green} />, t: "Reporting et contrôle qualité", d: "Rapports de visite, photos, points d'arrêt, réserves, non-conformités, actions correctives et validation client.", c: K.green },
      { icon: <Wallet size={22} color={K.ceyna} />, t: "Financement & transferts avec CEYNA PAY", d: "KOMA accompagne la structuration financière avec CEYNA PAY : transferts, paiements par jalons, justificatifs et suivi des décaissements.", c: K.ceyna },
    ];
    return (
      <SectionWrap bg={K.bg}>
        <STitle badge="Pourquoi KOMA" title="Six piliers pour sécuriser votre investissement" sub="Chaque décision est tracée, chaque étape est contrôlée, chaque partenaire est évalué, chaque paiement est justifié." />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 18 }}>
          {pills.map((p, i) => (
            <Kard key={i}>
              <IconBox icon={p.icon} color={p.c} />
              <h3 style={{ fontSize: 17, fontWeight: 700, color: K.night, marginTop: 16, marginBottom: 8 }}>{p.t}</h3>
              <p style={{ fontSize: 13.5, color: K.gray, lineHeight: 1.65 }}>{p.d}</p>
            </Kard>
          ))}
        </div>
      </SectionWrap>
    );
  };

  // ═══ CLIENT JOURNEY ═══
  const Journey = () => {
    const types = ["Construction neuve", "Reprise de chantier", "Rénovation", "Études & expertise", "Aménagement intérieur"];
    const allSteps = [
      // Construction neuve
      [
        { t: "Découverte", o: "Comprendre le besoin, le budget, le pays, la ville, le type de projet", a: "Entretien, questionnaire, scoring, recommandations", l: "Fiche besoin, première orientation", d: "Le client décide de poursuivre ou non", p: "KOMA / SPOC", tag: "Gratuit" },
        { t: "Foncier", o: "Recherche, visite ou analyse d'un terrain", a: "Visite terrain, analyse titre, photos, recommandations", l: "Fiche terrain, contraintes, photos", d: "Valider ou écarter le terrain", p: "KOMA, partenaires fonciers", tag: "Sur devis" },
        { t: "Préfaisabilité", o: "Vérifier la cohérence terrain / budget / programme", a: "Estimation, analyse contraintes, ratios", l: "Note de faisabilité, estimation sommaire", d: "GO / NO GO", p: "KOMA, SCI WECARE, MOE", tag: "Sur devis" },
        { t: "Conception technique", o: "Produire ou vérifier les plans, APS, APD, structure", a: "APS, APD, notes de calcul, études techniques", l: "Plans, notice, dossier technique", d: "Validation des études", p: "MOE, architectes, bureaux d'études, SCI WECARE", tag: "Payant" },
        { t: "Devis & chiffrage", o: "Devis détaillé, analyse, comparaison des coûts", a: "DQE, BQE, consultation, analyse écarts", l: "Devis détaillé, comparatif, planning", d: "Accepter, ajuster ou consulter d'autres partenaires", p: "MOE, KOMA, fournisseurs", tag: "Payant" },
        { t: "Financement & transferts", o: "Structurer le besoin financier, organiser les transferts", a: "Budget consolidé, échéancier, paiements par jalons", l: "Échéancier, justificatifs, suivi financier", d: "Validation avant décaissement", p: "KOMA, CEYNA PAY", tag: "Selon projet" },
        { t: "Contractualisation", o: "Formaliser les engagements avec les partenaires", a: "Contrats, devis validés, planning, jalons", l: "Contrats signés, conditions de paiement", d: "Signature et lancement", p: "KOMA, AMOA, MOE, MOEX", tag: "Inclus" },
        { t: "Construction & suivi", o: "Suivre les travaux, coûts, délais, rapports, réserves", a: "Rapports, photos, PV, alertes, réserves", l: "Rapports mensuels, PV réception, DOE", d: "Validations par jalons, réception", p: "MOEX, techniciens, AMOA, KOMA", tag: "Payant" },
      ],
      // Reprise
      [
        { t: "Découverte", o: "Comprendre le besoin et l'état du chantier", a: "Entretien, visite, diagnostic", l: "Fiche besoin, état des lieux", d: "Décider de poursuivre", p: "SPOC", tag: "Gratuit" },
        { t: "Audit existant", o: "Évaluer l'état du bâti et des travaux", a: "Expertise, relevé, diagnostic structure", l: "Rapport d'audit, photos, non-conformités", d: "Décider de reprendre", p: "AMOA, expert, SCI WECARE", tag: "Payant" },
        { t: "Conception reprise", o: "Adapter les plans et le programme", a: "Mise à jour APS/APD, correctifs", l: "Plans corrigés, planning", d: "Valider la conception", p: "MOE, architecte", tag: "Payant" },
        { t: "Devis & chiffrage", o: "Chiffrer la reprise", a: "DQE spécifique reprise", l: "Devis, comparatif", d: "Valider le devis", p: "AMOA, MOE", tag: "Payant" },
        { t: "Financement & transferts", o: "Organiser les paiements pour la reprise", a: "Échéancier, transferts avec CEYNA PAY", l: "Suivi financier, justificatifs", d: "Valider les décaissements", p: "KOMA, CEYNA PAY", tag: "Selon projet" },
        { t: "Reprise chantier", o: "Exécuter et contrôler la reprise", a: "Rapports, checklists, PA, photos", l: "Rapports mensuels, PV réception", d: "Valider chaque jalon", p: "MOEX, AMOA", tag: "Payant" },
      ],
      // Rénovation
      [
        { t: "Découverte", o: "Comprendre le besoin de rénovation", a: "Entretien, visite, relevé", l: "Fiche besoin, état des lieux", d: "Décider de poursuivre", p: "SPOC", tag: "Gratuit" },
        { t: "Diagnostic", o: "Évaluer l'état du bien", a: "Expertise, relevé pathologies", l: "Rapport diagnostic, photos", d: "Décider du périmètre", p: "AMOA, expert", tag: "Payant" },
        { t: "Conception rénovation", o: "Définir le programme de rénovation", a: "Plans, descriptif travaux", l: "Dossier rénovation, planning", d: "Valider le périmètre", p: "MOE, architecte", tag: "Payant" },
        { t: "Devis & chiffrage", o: "Chiffrer la rénovation", a: "Consultation, comparaison", l: "Devis, recommandation", d: "Valider le devis", p: "AMOA, MOE", tag: "Payant" },
        { t: "Travaux & suivi", o: "Exécuter et contrôler", a: "Rapports, photos, checklists", l: "Rapports, PV réception", d: "Valider chaque jalon", p: "MOEX, AMOA", tag: "Payant" },
      ],
      // Études
      [
        { t: "Découverte", o: "Comprendre la demande d'étude", a: "Entretien, analyse documents", l: "Fiche besoin", d: "Décider de poursuivre", p: "SPOC", tag: "Gratuit" },
        { t: "Cadrage mission", o: "Définir le périmètre de l'étude", a: "Devis étude, planning", l: "Proposition technique et financière", d: "Commander l'étude", p: "AMOA", tag: "Payant" },
        { t: "Réalisation", o: "Produire l'étude", a: "Visite, relevé, calculs, analyse", l: "Rapport d'étude, recommandations", d: "Prendre connaissance", p: "MOE, bureau d'études", tag: "Payant" },
        { t: "Restitution", o: "Présenter les résultats", a: "Synthèse, échange, recommandations", l: "Synthèse client, documents GED", d: "Décider de la suite", p: "SPOC, AMOA", tag: "Inclus" },
      ],
      // Aménagement
      [
        { t: "Découverte", o: "Comprendre le besoin d'aménagement", a: "Entretien, relevé, inspiration", l: "Fiche besoin, moodboard", d: "Décider de poursuivre", p: "SPOC", tag: "Gratuit" },
        { t: "Conception intérieure", o: "Concevoir l'agencement", a: "Plans, choix matériaux, mobilier", l: "Plans aménagement, planches", d: "Valider le concept", p: "Architecte d'intérieur, Groupe Bati Innov", tag: "Payant" },
        { t: "Chiffrage", o: "Obtenir les devis", a: "Consultation fournisseurs, artisans", l: "Devis, comparatif", d: "Valider le budget", p: "AMOA, ETS Yves Deco", tag: "Payant" },
        { t: "Réalisation & suivi", o: "Exécuter l'aménagement", a: "Commandes, pose, finitions", l: "Photos avant/après, PV réception", d: "Valider la livraison", p: "MOEX, artisans", tag: "Payant" },
      ],
    ];
    const steps = allSteps[projType] || allSteps[0];
    const s = steps[activeStep] || steps[0];

    return (
      <SectionWrap bg={K.white} id="parcours">
        <STitle badge="Parcours client" title="Un parcours structuré, adapté à votre projet" sub="De la première prise de contact à la réception, chaque étape est documentée, chiffrée, validée et suivie." />
        {/* Type selector */}
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "center", marginBottom: 36 }}>
          {types.map((t, i) => (
            <button key={i} onClick={() => { setProjType(i); setActiveStep(0); }} style={{
              padding: "10px 20px", borderRadius: 10, fontSize: 13, fontWeight: 600,
              border: `1.5px solid ${projType === i ? K.blue : "#E2E8F0"}`,
              background: projType === i ? `${K.blue}10` : K.white,
              color: projType === i ? K.blue : K.night,
              cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
            }}>{t}</button>
          ))}
        </div>
        {/* Timeline */}
        <div style={{ display: "flex", gap: 4, marginBottom: 28, overflowX: "auto", paddingBottom: 8 }}>
          {steps.map((st, i) => (
            <button key={i} onClick={() => setActiveStep(i)} style={{
              flex: "1 0 auto", minWidth: 88, padding: "12px 6px", border: "none",
              borderRadius: 12, cursor: "pointer", textAlign: "center",
              background: activeStep === i ? `linear-gradient(135deg, ${K.blue}, ${K.blueDark})` : K.bg,
              fontFamily: "'DM Sans', sans-serif",
            }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: activeStep === i ? "rgba(255,255,255,.65)" : K.gray }}>Étape {i + 1}</div>
              <div style={{ fontSize: 12.5, fontWeight: 700, color: activeStep === i ? "#fff" : K.night, marginTop: 2 }}>{st.t}</div>
            </button>
          ))}
        </div>
        {/* Detail */}
        <div style={{ background: K.bg, borderRadius: 22, padding: "clamp(24px,4vw,40px)", border: "1px solid #E8ECF0" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12, marginBottom: 20 }}>
            <div>
              <Badge color={s.tag === "Gratuit" ? K.success : s.tag === "Inclus" ? K.blue : s.tag === "Selon projet" ? K.ceyna : K.orange}>{s.tag}</Badge>
              <h3 style={{ fontSize: 22, fontWeight: 800, color: K.night, marginTop: 8 }}>Étape {activeStep + 1} — {s.t}</h3>
              <p style={{ fontSize: 15, color: K.gray, marginTop: 4 }}>{s.o}</p>
            </div>
            <div style={{ display: "flex", gap: 6 }}>
              <button onClick={() => setActiveStep(Math.max(0, activeStep - 1))} style={{ width: 38, height: 38, borderRadius: 10, border: "1px solid #E2E8F0", background: K.white, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}><ChevronLeft size={16} color={K.night} /></button>
              <button onClick={() => setActiveStep(Math.min(steps.length - 1, activeStep + 1))} style={{ width: 38, height: 38, borderRadius: 10, border: "1px solid #E2E8F0", background: K.white, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}><ChevronRight size={16} color={K.night} /></button>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: 14 }}>
            {[
              { label: "Actions KOMA", value: s.a, icon: <Zap size={15} color={K.blue} /> },
              { label: "Livrables", value: s.l, icon: <FileText size={15} color={K.green} /> },
              { label: "Décision client", value: s.d, icon: <Target size={15} color={K.orange} /> },
              { label: "Partenaires", value: s.p, icon: <Users size={15} color={K.violet} /> },
            ].map((c, i) => (
              <div key={i} style={{ background: K.white, borderRadius: 14, padding: 16, border: "1px solid #E8ECF0" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 7 }}>
                  {c.icon}<span style={{ fontSize: 11, fontWeight: 700, color: K.gray, textTransform: "uppercase", letterSpacing: 0.5 }}>{c.label}</span>
                </div>
                <p style={{ fontSize: 13.5, color: K.night, lineHeight: 1.6 }}>{c.value}</p>
              </div>
            ))}
          </div>
        </div>
      </SectionWrap>
    );
  };

  // ═══ PLATFORM ═══
  const PlatformSection = () => {
    const tabs = [
      { l: "Tableau de bord", i: <Layout size={15} /> },
      { l: "Budget & coûts", i: <PieChart size={15} /> },
      { l: "Financement & paiements", i: <Wallet size={15} /> },
      { l: "Documents / GED", i: <FolderOpen size={15} /> },
      { l: "Suivi chantier", i: <Camera size={15} /> },
      { l: "Partenaires", i: <Users size={15} /> },
      { l: "IA KOMA", i: <BrainCircuit size={15} /> },
    ];
    const feats = [
      [
        { t: "Vision projet consolidée", d: "Avancement, phase active, prochains jalons, alertes et indicateurs clés." },
        { t: "Multi-portails synchronisés", d: "Client, SPOC, AMOA, MOE, MOEX, Admin, Supply : chacun voit ce qui le concerne." },
        { t: "Alertes temps réel", d: "Retards, dépassements, documents manquants, validations en attente." },
        { t: "Historique des décisions", d: "Chaque validation, rejet et commentaire est horodaté et tracé." },
      ],
      [
        { t: "Budget prévu vs engagé vs payé", d: "Trois colonnes, zéro surprise. Chaque écart est signalé automatiquement." },
        { t: "Devis comparés et analysés", d: "DQE, BQE et offres fournisseurs analysés côte à côte." },
        { t: "Échéancier de paiement", d: "Plan de décaissement lié aux jalons et aux validations terrain." },
        { t: "Justificatifs centralisés", d: "Factures, bons de commande, bons de livraison : tout est archivé." },
      ],
      [
        { t: "Transferts avec CEYNA PAY", d: "Les transferts de fonds sont facilités, tracés et rattachés aux étapes du projet." },
        { t: "Paiements par jalons", d: "Chaque décaissement est conditionné à une validation : livrable, rapport ou PV." },
        { t: "Bénéficiaires / prestataires", d: "Liste des destinataires, factures, justificatifs et historique complet." },
        { t: "Alertes de dépassement", d: "Écart budget, reste à payer, statut de validation client / KOMA / partenaire." },
      ],
      [
        { t: "GED structurée par projet", d: "14 dossiers normés, nommage automatique, versioning, audit trail." },
        { t: "Validation documentaire", d: "Circuit brouillon → soumis → validé → rejeté avec commentaires." },
        { t: "Génération PDF KOMA", d: "Rapports, PV, devis et factures au format officiel." },
        { t: "Pièces manquantes détectées", d: "La plateforme signale les documents absents avant passage de phase." },
      ],
      [
        { t: "Rapports de visite", d: "Photos géolocalisées, observations, non-conformités et points d'arrêt." },
        { t: "22+ checklists qualité", d: "Ferraillage, béton, électricité, plomberie, étanchéité et plus." },
        { t: "Photos & vidéos chantier", d: "Galerie horodatée, classée par étape, lot et corps de métier." },
        { t: "Stock & approvisionnement", d: "Entrées, sorties, écarts, alertes rupture et consommation par tâche." },
      ],
      [
        { t: "Portail Client", d: "Consulter, suivre, valider, télécharger, échanger et décider." },
        { t: "Portail SPOC / KOMA", d: "Coordonner, piloter, arbitrer, vérifier et contrôler." },
        { t: "Portail AMOA / MOE / MOEX", d: "Contrôle exigences, études techniques, exécution et remontées terrain." },
        { t: "Portail Admin / Supply", d: "Gestion droits, partenaires, logs, fournisseurs, commandes, réceptions." },
      ],
      [
        { t: "Synthèse automatique des rapports", d: "L'IA résume photos, commentaires et tâches pour le SPOC et le client." },
        { t: "Alertes prédictives", d: "Retards, météo, approvisionnement, dépassements, documents manquants." },
        { t: "Analyse photos chantier", d: "Détection assistée d'écarts visuels, validée par un contrôleur humain." },
        { t: "Rapprochement devis / facture / paiement", d: "L'IA détecte les incohérences et prépare les demandes de décaissement." },
      ],
    ];
    return (
      <SectionWrap bg={`linear-gradient(165deg, ${K.night} 0%, #0c1a3a 100%)`} id="plateforme">
        <STitle light badge="La plateforme" title="Une plateforme unique pour suivre votre projet, vos décisions, vos partenaires et vos paiements." sub="Chaque rôle dispose d'un portail adapté. Chaque action importante est tracée. Chaque décision est documentée." />
        {/* Tabs */}
        <div style={{ display: "flex", gap: 5, flexWrap: "wrap", justifyContent: "center", marginBottom: 36 }}>
          {tabs.map((t, i) => (
            <button key={i} onClick={() => setPfTab(i)} style={{
              display: "flex", alignItems: "center", gap: 7,
              padding: "9px 17px", borderRadius: 10, fontSize: 12.5, fontWeight: 600,
              border: `1.5px solid ${pfTab === i ? K.blue : "rgba(255,255,255,.08)"}`,
              background: pfTab === i ? `${K.blue}18` : "rgba(255,255,255,.03)",
              color: pfTab === i ? K.blue : "rgba(255,255,255,.5)",
              cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
            }}>{t.i}{t.l}</button>
          ))}
        </div>
        {/* Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(270px, 1fr))", gap: 14 }}>
          {feats[pfTab].map((f, i) => (
            <GlassCard key={i}>
              <h4 style={{ fontSize: 15.5, fontWeight: 700, color: "#fff", marginBottom: 8 }}>{f.t}</h4>
              <p style={{ fontSize: 13, color: "rgba(255,255,255,.5)", lineHeight: 1.65 }}>{f.d}</p>
            </GlassCard>
          ))}
        </div>
        {/* IA notice */}
        {pfTab === 6 && (
          <div style={{ marginTop: 20, padding: 18, borderRadius: 14, background: `${K.violet}12`, border: `1px solid ${K.violet}25`, display: "flex", alignItems: "flex-start", gap: 12 }}>
            <Sparkles size={18} color={K.violet} style={{ marginTop: 2, flexShrink: 0 }} />
            <p style={{ fontSize: 13, color: "rgba(255,255,255,.65)", lineHeight: 1.65 }}>
              L'IA assiste les équipes mais ne décide jamais seule. Chaque contenu généré par IA porte un badge visible et doit être validé par un humain qualifié.
            </p>
          </div>
        )}
        <div style={{ textAlign: "center", marginTop: 36 }}>
          <Btn onClick={() => go("contact")}>Demander une démonstration</Btn>
        </div>
      </SectionWrap>
    );
  };

  // ═══ FINANCEMENT & TRANSFERTS ═══
  const Finance = () => {
    const workflow = [
      { n: "1", t: "Estimation du besoin", d: "Budget global, postes, échéancier prévisionnel." },
      { n: "2", t: "Structuration financière", d: "Plan de financement, apport, besoin, calendrier." },
      { n: "3", t: "Transfert avec CEYNA PAY", d: "Transferts facilités, sécurisés et tracés." },
      { n: "4", t: "Paiement selon jalons", d: "Chaque décaissement conditionné à une validation." },
      { n: "5", t: "Justificatifs centralisés", d: "Factures, BL, PV rattachés au paiement." },
      { n: "6", t: "Suivi en temps réel", d: "Dashboard financier dans la plateforme KOMA." },
      { n: "7", t: "Alertes et décisions", d: "Écarts, dépassements, reste à payer, prochains jalons." },
    ];
    const dashItems = [
      { l: "Budget global estimé", v: "32.8M FCFA", c: K.blue },
      { l: "Apport disponible", v: "20.0M FCFA", c: K.success },
      { l: "Besoin de financement", v: "12.8M FCFA", c: K.orange },
      { l: "Transferts réalisés", v: "15.4M FCFA", c: K.ceyna },
      { l: "Paiements validés", v: "12.6M FCFA", c: K.success },
      { l: "Factures en attente", v: "3", c: K.orange },
      { l: "Prochain décaissement", v: "2.4M FCFA", c: K.ceyna },
      { l: "Écart budget", v: "+1.2M FCFA", c: K.danger },
    ];
    return (
      <SectionWrap bg={K.white} id="financement">
        <STitle badge="Financement & transferts" title="Gardez la maîtrise de votre argent." sub="KOMA accompagne la structuration financière de votre projet avec CEYNA PAY pour faciliter les transferts, suivre les paiements et rattacher chaque décaissement à une étape validée." />

        {/* CEYNA PAY card */}
        <div style={{
          background: `linear-gradient(135deg, ${K.ceyna}08, ${K.ceyna}03)`,
          borderRadius: 22, padding: 32, border: `1px solid ${K.ceyna}18`, marginBottom: 40,
          display: "flex", flexWrap: "wrap", gap: 28, alignItems: "center",
        }}>
          <div style={{ flex: "1 1 300px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
              <div style={{
                width: 52, height: 52, borderRadius: 14,
                background: `linear-gradient(135deg, ${K.ceyna}, #1D4ED8)`,
                display: "flex", alignItems: "center", justifyContent: "center",
              }}><Wallet size={24} color="#fff" /></div>
              <div>
                <div style={{ fontSize: 20, fontWeight: 800, color: K.night }}>CEYNA PAY</div>
                <div style={{ fontSize: 12, fontWeight: 600, color: K.ceyna }}>Partenaire financier & transfert de fonds</div>
              </div>
            </div>
            <p style={{ fontSize: 14, color: K.gray, lineHeight: 1.7, marginBottom: 16 }}>
              Accompagnement des transferts de fonds, sécurisation des flux financiers, appui au paiement des prestataires et fournisseurs selon les jalons validés.
            </p>
            <p style={{ fontSize: 13, color: K.blueDark, fontWeight: 600, lineHeight: 1.6 }}>
              Permettre à la diaspora de financer et régler son projet avec plus de visibilité, de traçabilité et de sérénité.
            </p>
          </div>
          {/* Mini dashboard */}
          <div style={{ flex: "1 1 340px", minWidth: 280 }}>
            <div style={{ background: K.white, borderRadius: 16, padding: 20, border: "1px solid #E8ECF0", boxShadow: "0 4px 16px rgba(0,0,0,.04)" }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: K.gray, textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 12 }}>Suivi financier projet</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                {dashItems.map((d, i) => (
                  <div key={i} style={{ padding: "8px 10px", borderRadius: 10, background: K.bg, border: "1px solid #E8ECF0" }}>
                    <div style={{ fontSize: 9.5, fontWeight: 600, color: K.gray }}>{d.l}</div>
                    <div style={{ fontSize: 14, fontWeight: 800, color: d.c === K.danger ? K.danger : K.night, marginTop: 2 }}>{d.v}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Important notice */}
        <div style={{ background: `${K.orange}08`, borderRadius: 14, padding: 20, border: `1px solid ${K.orange}20`, marginBottom: 40, display: "flex", alignItems: "flex-start", gap: 12 }}>
          <AlertTriangle size={18} color={K.orange} style={{ marginTop: 2, flexShrink: 0 }} />
          <p style={{ fontSize: 13.5, color: K.night, lineHeight: 1.65 }}>
            <strong>Important :</strong> KOMA n'est pas une banque et ne finance pas directement les projets. KOMA accompagne la structuration financière. CEYNA PAY est le partenaire financier qui facilite les transferts de fonds.
          </p>
        </div>

        {/* Workflow */}
        <h3 style={{ fontSize: 22, fontWeight: 800, color: K.night, textAlign: "center", marginBottom: 28 }}>Parcours financement en 7 étapes</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: 10, marginBottom: 36 }}>
          {workflow.map((w, i) => (
            <div key={i} style={{ background: K.bg, borderRadius: 14, padding: 18, textAlign: "center", border: "1px solid #E8ECF0" }}>
              <div style={{
                width: 34, height: 34, borderRadius: "50%",
                background: `linear-gradient(135deg, ${K.ceyna}, #1D4ED8)`,
                color: "#fff", fontSize: 13, fontWeight: 800,
                display: "flex", alignItems: "center", justifyContent: "center",
                margin: "0 auto 10px",
              }}>{w.n}</div>
              <div style={{ fontSize: 13, fontWeight: 700, color: K.night, marginBottom: 4 }}>{w.t}</div>
              <div style={{ fontSize: 11.5, color: K.gray, lineHeight: 1.5 }}>{w.d}</div>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <Btn variant="ceyna" onClick={() => go("contact")} icon={<Wallet size={14} />}>Sécuriser mes transferts</Btn>
          <Btn variant="secondary" onClick={() => go("contact")}>Simuler mon besoin</Btn>
        </div>
      </SectionWrap>
    );
  };

  // ═══ SOLUTIONS ═══
  const Solutions = () => {
    const sols = [
      { i: <Target size={22} color={K.blue} />, t: "Cadrage & préfaisabilité", d: "Comprendre le besoin, cadrer le budget, vérifier la cohérence du projet avant de s'engager.", c: K.blue },
      { i: <MapPin size={22} color={K.green} />, t: "Foncier", d: "Recherche, visite, analyse terrain, contraintes urbanistiques, photos, recommandations.", c: K.green },
      { i: <PenTool size={22} color={K.violet} />, t: "Études & conception", d: "APS, APD, plans, structure, études de sol avec architectes, MOE et bureaux d'études.", c: K.violet },
      { i: <Calculator size={22} color={K.orange} />, t: "Devis & chiffrage", d: "Analyse d'un devis existant, devis détaillé, BQE, DQE, estimation, comparaison.", c: K.orange },
      { i: <Wallet size={22} color={K.ceyna} />, t: "Financement & transferts", d: "Structuration du besoin, CEYNA PAY, transferts, paiements par jalons, justificatifs.", c: K.ceyna },
      { i: <Users size={22} color={K.blue} />, t: "Sélection partenaires", d: "AMOA, MOE, MOEX, techniciens, fournisseurs qualifiés : évaluation et notation continue.", c: K.blue },
      { i: <Camera size={22} color={K.green} />, t: "Suivi chantier", d: "Rapports, photos, vidéos, coûts, délais, réserves, non-conformités, points d'arrêt.", c: K.green },
      { i: <Package size={22} color={K.blueDark} />, t: "Produits techniques & approvisionnement", d: "Matériaux, anti-humidité, solutions constructives, fournitures spécialisées.", c: K.blueDark },
      { i: <Home size={22} color={K.gray} />, t: "Gestion immobilière", d: "Gestion locative, maintenance, charges, SAV — module à venir.", c: K.gray, future: true },
    ];
    return (
      <SectionWrap bg={K.bg} id="solutions">
        <STitle badge="Solutions" title="Des solutions pour chaque étape de votre projet" sub="Du premier entretien à la réception, KOMA couvre l'ensemble du cycle immobilier." />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(270px, 1fr))", gap: 16 }}>
          {sols.map((s, i) => (
            <Kard key={i} style={{ opacity: s.future ? 0.65 : 1, position: "relative" }}>
              {s.future && <Badge color={K.gray} bg="#E2E8F0">Bientôt</Badge>}
              <IconBox icon={s.i} color={s.c} />
              <h3 style={{ fontSize: 16, fontWeight: 700, color: K.night, marginTop: 14, marginBottom: 6 }}>{s.t}</h3>
              <p style={{ fontSize: 13.5, color: K.gray, lineHeight: 1.65 }}>{s.d}</p>
            </Kard>
          ))}
        </div>
      </SectionWrap>
    );
  };

  // ═══ PARTNERS — CORRECTED V2 ═══
  const Partners = () => {
    const cats = [
      {
        cat: "A. AMOA / ingénierie / suivi technique",
        partners: [
          { name: "SCI WECARE", role: "AMOA / suivi technique", desc: "Appui terrain, contrôle, coordination, reporting projet, assistance technique.", val: "Renforcer la qualité du suivi, la conformité et la remontée d'informations terrain.", color: K.green },
        ],
      },
      {
        cat: "B. Financement & transferts de fonds",
        partners: [
          { name: "CEYNA PAY", role: "Partenaire financier & transfert de fonds", desc: "Transferts, flux financiers, appui aux paiements selon jalons validés.", val: "Sécuriser les flux financiers et tracer les paiements.", color: K.ceyna },
        ],
      },
      {
        cat: "C. Matériaux / solutions constructives",
        partners: [
          { name: "TERRANOV BRICK", role: "Solutions constructives / matériaux", desc: "Solutions de briques, matériaux et alternatives constructives.", val: "Accès à des solutions constructives adaptées et maîtrisées.", color: K.blue },
          { name: "Moses STONE", role: "Pierre / revêtements / matériaux", desc: "Solutions pierre, revêtements et matériaux spécialisés.", val: "Améliorer la qualité esthétique et technique des finitions.", color: K.blue },
        ],
      },
      {
        cat: "D. Solutions techniques / anti-humidité / produits techniques",
        partners: [
          { name: "Les Pros du Bâtiment", role: "Anti-humidité & produits techniques", desc: "Solutions pour le traitement de l'humidité, pathologies du bâtiment, produits spécialisés et besoins techniques spécifiques des chantiers.", val: "Réduire les risques liés à l'humidité, infiltrations, traitements préventifs et correctifs.", color: K.blueDark },
        ],
      },
      {
        cat: "E. Construction / travaux / rénovation",
        partners: [
          { name: "GNT BUILDING", role: "Construction / travaux / rénovation", desc: "Entreprise partenaire positionnée sur les travaux de construction, rénovation ou exécution selon les besoins du projet.", val: "Capacité d'exécution terrain structurée pour les projets nécessitant une entreprise de construction.", color: K.green },
          { name: "DCIS", role: "Construction / travaux", desc: "Rôle et périmètre à confirmer selon projet.", val: "—", color: K.gray, status: "Référencé — rôle à préciser" },
        ],
      },
      {
        cat: "F. Ouvrages bois / menuiserie / agencement",
        partners: [
          { name: "Groupe Bati Innov", role: "Ouvrages bois / menuiserie / agencement", desc: "Conception, fabrication ou réalisation d'ouvrages bois : portes, fenêtres, cuisines, mobiliers, agencements et menuiseries.", val: "Expertise spécialisée ouvrages bois, finitions menuisées et aménagements intérieurs/extérieurs.", color: K.greenDark },
        ],
      },
      {
        cat: "G. Lots techniques",
        partners: [
          { name: "TSAGUE Électricité", role: "Électricité / lots techniques", desc: "Interventions électriques, installations, lots techniques selon projet.", val: "Appui spécialisé pour les besoins électriques.", color: K.orange },
        ],
      },
      {
        cat: "H. Finitions / décoration / ameublement",
        partners: [
          { name: "ETS Yves Deco", role: "Décoration / finitions / ameublement", desc: "Appui décoration, finitions, mobilier ou agencement selon projet.", val: "Améliorer la qualité d'usage et l'esthétique finale du bien.", color: K.violet },
        ],
      },
      {
        cat: "I. Approvisionnement / commerce / logistique",
        partners: [
          { name: "ENTRADE", role: "Approvisionnement / commerce / logistique", desc: "Appui aux achats, fournitures, sourcing ou logistique selon besoin.", val: "Faciliter l'accès aux produits et solutions d'approvisionnement.", color: K.blue },
        ],
      },
      {
        cat: "J. Réseau terrain",
        partners: [
          { name: "100 techniciens indépendants qualifiés", role: "Réseau terrain", desc: "Maçons, électriciens, plombiers, menuisiers, peintres, carreleurs, ferronniers et autres corps d'état.", val: "Mobiliser des compétences terrain avec qualification, suivi et évaluation.", color: K.success },
        ],
      },
    ];

    const qualSteps = [
      { n: "1", t: "Référencement" },
      { n: "2", t: "Vérification documents" },
      { n: "3", t: "Analyse références" },
      { n: "4", t: "Évaluation technique" },
      { n: "5", t: "Mission test" },
      { n: "6", t: "Notation continue" },
      { n: "7", t: "Label KOMA" },
    ];

    return (
      <SectionWrap bg={K.white} id="partenaires">
        <STitle badge="Partenaires" title="Un écosystème de partenaires déjà constitué" sub="KOMA s'appuie sur des partenaires techniques, financiers, fournisseurs, entreprises et techniciens qualifiés pour sécuriser chaque étape." />
        <p style={{ textAlign: "center", fontSize: 13, color: K.gray, marginTop: -36, marginBottom: 40, fontStyle: "italic" }}>
          Partenaires, entreprises et intervenants référencés dans l'écosystème KOMA
        </p>

        {/* Partner categories */}
        {cats.map((c, ci) => (
          <div key={ci} style={{ marginBottom: 28 }}>
            <h4 style={{ fontSize: 14, fontWeight: 700, color: K.blueDark, marginBottom: 12, textTransform: "uppercase", letterSpacing: 0.5 }}>{c.cat}</h4>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 12 }}>
              {c.partners.map((p, pi) => (
                <div key={pi} style={{
                  background: K.bg, borderRadius: 16, padding: 22,
                  border: "1px solid #E8ECF0", position: "relative",
                }}>
                  {p.status && <span style={{ position: "absolute", top: 12, right: 12, fontSize: 10, fontWeight: 600, color: K.gray, background: "#E2E8F0", padding: "3px 8px", borderRadius: 6 }}>{p.status}</span>}
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
                    <div style={{
                      width: 40, height: 40, borderRadius: 10,
                      background: `${p.color}15`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 14, fontWeight: 900, color: p.color,
                    }}>{p.name.charAt(0)}</div>
                    <div>
                      <div style={{ fontSize: 15, fontWeight: 700, color: K.night }}>{p.name}</div>
                      <div style={{ fontSize: 11, fontWeight: 600, color: p.color }}>{p.role}</div>
                    </div>
                  </div>
                  <p style={{ fontSize: 13, color: K.gray, lineHeight: 1.6, marginBottom: 6 }}>{p.desc}</p>
                  {p.val !== "—" && <p style={{ fontSize: 12, color: K.blueDark, fontWeight: 600, lineHeight: 1.5 }}>→ {p.val}</p>}
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Qualification */}
        <div style={{ marginTop: 48 }}>
          <h3 style={{ fontSize: 22, fontWeight: 800, color: K.night, textAlign: "center", marginBottom: 28 }}>Processus de qualification en 7 étapes</h3>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "center" }}>
            {qualSteps.map((s, i) => (
              <div key={i} style={{
                background: K.bg, borderRadius: 12, padding: "14px 18px", textAlign: "center",
                border: "1px solid #E8ECF0", minWidth: 120, flex: "1 1 auto",
              }}>
                <div style={{
                  width: 30, height: 30, borderRadius: "50%",
                  background: `linear-gradient(135deg, ${K.blue}, ${K.green})`,
                  color: "#fff", fontSize: 12, fontWeight: 800,
                  display: "inline-flex", alignItems: "center", justifyContent: "center", marginBottom: 8,
                }}>{s.n}</div>
                <div style={{ fontSize: 12.5, fontWeight: 700, color: K.night }}>{s.t}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 36, flexWrap: "wrap" }}>
          <Btn onClick={() => go("contact")}>Devenir partenaire KOMA</Btn>
          <Btn variant="secondary" onClick={() => go("pourquoi")}>Découvrir notre méthode</Btn>
        </div>
      </SectionWrap>
    );
  };

  // ═══ USE CASES ═══
  const UseCases = () => {
    const cases = [
      { e: "🏗️", t: "Je n'ai pas de terrain", d: "KOMA vous aide à rechercher, visiter et analyser un terrain adapté.", p: "Découverte → Foncier → Préfaisabilité" },
      { e: "📐", t: "J'ai un terrain mais je doute de mon budget", d: "KOMA vérifie la cohérence entre programme, terrain et enveloppe.", p: "Préfaisabilité → Conception → Devis" },
      { e: "📄", t: "J'ai déjà des plans", d: "KOMA fait analyser vos plans par un MOE qualifié et lance la consultation.", p: "Analyse plans → Devis → Contractualisation" },
      { e: "🔍", t: "J'ai un devis à faire analyser", d: "Cohérence technique, prix marché, postes manquants, risques cachés.", p: "Analyse devis → Recommandations" },
      { e: "🚧", t: "Mon chantier est arrêté", d: "Audit terrain, non-conformités identifiées, plan de reprise proposé.", p: "Audit → Conception reprise → Travaux" },
      { e: "🔨", t: "Je veux rénover un bien", d: "Diagnostic, programme de rénovation, chiffrage et suivi à distance.", p: "Diagnostic → Conception → Travaux" },
      { e: "📷", t: "Je veux suivre les travaux à distance", d: "Rapports photo, tableaux de bord, alertes et validations.", p: "Plateforme de suivi" },
      { e: "👷", t: "Je cherche des techniciens fiables", d: "KOMA sélectionne et évalue les intervenants terrain.", p: "Sélection → Qualification → Mission" },
      { e: "💰", t: "Je veux financer mon projet", d: "Estimation du besoin, structuration du dossier, options avec CEYNA PAY.", p: "Estimation → Structuration → CEYNA PAY" },
      { e: "🔐", t: "Je veux transférer des fonds en sécurité", d: "Avec CEYNA PAY, transferts et paiements sont tracés et documentés.", p: "Transfert → Paiement jalon → Justificatif" },
    ];
    return (
      <SectionWrap bg={K.bg} id="cas">
        <STitle badge="Cas d'usage" title="Quelle est votre situation ?" sub="Chaque projet est unique. Voici des situations courantes et le parcours recommandé." />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 14 }}>
          {cases.map((c, i) => (
            <Kard key={i} style={{ cursor: "pointer" }}>
              <span style={{ fontSize: 26 }}>{c.e}</span>
              <h3 style={{ fontSize: 15.5, fontWeight: 700, color: K.night, marginTop: 12, marginBottom: 6 }}>{c.t}</h3>
              <p style={{ fontSize: 13, color: K.gray, lineHeight: 1.6, marginBottom: 12 }}>{c.d}</p>
              <span style={{ fontSize: 11.5, fontWeight: 600, color: K.blue, background: `${K.blue}10`, padding: "5px 12px", borderRadius: 7, display: "inline-block" }}>{c.p}</span>
            </Kard>
          ))}
        </div>
      </SectionWrap>
    );
  };

  // ═══ TRUST ═══
  const Trust = () => {
    const items = [
      { i: <Globe size={17} color={K.blue} />, t: "Société basée en France (SAS)" },
      { i: <Wallet size={17} color={K.ceyna} />, t: "Partenaire financier : CEYNA PAY" },
      { i: <Award size={17} color={K.green} />, t: "Partenaires techniques référencés" },
      { i: <Users size={17} color={K.green} />, t: "100 techniciens indépendants qualifiés" },
      { i: <FolderOpen size={17} color={K.violet} />, t: "Documents centralisés et versionnés" },
      { i: <Lock size={17} color={K.blue} />, t: "Décisions tracées et horodatées" },
      { i: <FileCheck size={17} color={K.green} />, t: "Contrats et livrables formalisés" },
      { i: <Receipt size={17} color={K.orange} />, t: "Paiements et justificatifs suivis" },
      { i: <ClipboardCheck size={17} color={K.blue} />, t: "Reporting régulier au client" },
      { i: <Shield size={17} color={K.green} />, t: "Contrôle qualité à chaque étape" },
      { i: <Eye size={17} color={K.violet} />, t: "Transparence coûts et délais" },
      { i: <BarChart3 size={17} color={K.blue} />, t: "Historique complet du projet" },
    ];
    return (
      <SectionWrap bg={K.white}>
        <STitle badge="Confiance" title="Un cadre de confiance construit pour la diaspora" sub="Investir à distance demande des garanties. KOMA structure chaque interaction pour vous donner le contrôle." />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 10, marginBottom: 36 }}>
          {items.map((it, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "13px 16px", borderRadius: 12, background: K.bg, border: "1px solid #E8ECF0" }}>
              {it.i}<span style={{ fontSize: 13.5, fontWeight: 600, color: K.night }}>{it.t}</span>
            </div>
          ))}
        </div>
        {/* Client view */}
        <div style={{ background: `linear-gradient(135deg, ${K.blue}06, ${K.green}04)`, borderRadius: 20, padding: 32, border: `1px solid ${K.blue}12` }}>
          <h3 style={{ fontSize: 20, fontWeight: 800, color: K.night, marginBottom: 20 }}>Ce que le client voit à chaque étape</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 10 }}>
            {[
              "Livrables produits et validés",
              "Coûts engagés et justificatifs",
              "Documents projet à jour",
              "Validations en attente",
              "Prochains jalons et échéances",
              "Risques identifiés",
              "Recommandations KOMA",
              "Paiements réalisés et à venir",
            ].map((v, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 9 }}>
                <CheckCircle2 size={15} color={K.success} />
                <span style={{ fontSize: 13.5, color: K.night }}>{v}</span>
              </div>
            ))}
          </div>
        </div>
      </SectionWrap>
    );
  };

  // ═══ CONTACT ═══
  const Contact = () => {
    const fld = {
      width: "100%", padding: "12px 16px", borderRadius: 11,
      border: "1.5px solid #E2E8F0", fontSize: 14,
      fontFamily: "'DM Sans', sans-serif", background: K.white,
      outline: "none", boxSizing: "border-box",
    };
    return (
      <SectionWrap bg={`linear-gradient(165deg, ${K.night}, ${K.nightAlt})`} id="contact">
        <STitle light badge="Contact" title="Parlez-nous de votre projet." sub="Nous vous aidons à le structurer. Premier échange sans engagement." />
        {sent ? (
          <div style={{ textAlign: "center", padding: 56, background: "rgba(255,255,255,.05)", borderRadius: 22, border: "1px solid rgba(255,255,255,.08)" }}>
            <CheckCircle2 size={52} color={K.success} />
            <h3 style={{ fontSize: 24, fontWeight: 800, color: "#fff", marginTop: 16 }}>Demande envoyée</h3>
            <p style={{ color: "rgba(255,255,255,.55)", marginTop: 10 }}>Notre équipe vous contactera sous 48h.</p>
            <Btn onClick={() => setSent(false)} style={{ marginTop: 20 }} icon={null}>Envoyer une autre demande</Btn>
          </div>
        ) : (
          <div style={{ background: "rgba(255,255,255,.04)", borderRadius: 22, padding: "clamp(24px,4vw,40px)", border: "1px solid rgba(255,255,255,.08)", backdropFilter: "blur(10px)", maxWidth: 960, margin: "0 auto" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 14 }}>
              {[
                { l: "Nom complet *", ph: "Votre nom", t: "text" },
                { l: "Email *", ph: "email@exemple.com", t: "email" },
                { l: "Téléphone", ph: "+33 6 00 00 00 00", t: "tel" },
                { l: "Pays de résidence", ph: "France, Belgique...", t: "text" },
                { l: "Pays / Ville du projet", ph: "Cameroun — Yaoundé", t: "text" },
              ].map((f, i) => (
                <div key={i}>
                  <label style={{ fontSize: 11.5, fontWeight: 600, color: "rgba(255,255,255,.45)", display: "block", marginBottom: 6 }}>{f.l}</label>
                  <input style={fld} type={f.t} placeholder={f.ph} />
                </div>
              ))}
              <div>
                <label style={{ fontSize: 11.5, fontWeight: 600, color: "rgba(255,255,255,.45)", display: "block", marginBottom: 6 }}>Type de projet</label>
                <select style={{ ...fld, cursor: "pointer" }}>
                  <option value="">Sélectionner</option>
                  {["Construction neuve", "Études / expertise", "Reprise de chantier", "Rénovation", "Ameublement / agencement", "Analyse de devis", "Financement / transfert de fonds"].map(o => <option key={o}>{o}</option>)}
                </select>
              </div>
              <div>
                <label style={{ fontSize: 11.5, fontWeight: 600, color: "rgba(255,255,255,.45)", display: "block", marginBottom: 6 }}>Budget estimé</label>
                <select style={{ ...fld, cursor: "pointer" }}>
                  <option value="">Sélectionner</option>
                  {["Moins de 15M FCFA", "15M – 30M FCFA", "30M – 60M FCFA", "60M – 100M FCFA", "Plus de 100M FCFA", "Je ne sais pas encore"].map(o => <option key={o}>{o}</option>)}
                </select>
              </div>
              <div>
                <label style={{ fontSize: 11.5, fontWeight: 600, color: "rgba(255,255,255,.45)", display: "block", marginBottom: 6 }}>Priorité principale</label>
                <select style={{ ...fld, cursor: "pointer" }}>
                  <option value="">Sélectionner</option>
                  {["Budget", "Délais", "Qualité", "Trouver des partenaires", "Analyser un devis", "Financement", "Transfert de fonds", "Reprise de chantier", "Suivi à distance"].map(o => <option key={o}>{o}</option>)}
                </select>
              </div>
            </div>
            {/* Checkboxes */}
            <div style={{ display: "flex", gap: 16, marginTop: 18, flexWrap: "wrap" }}>
              {["Terrain disponible", "Plans disponibles", "Devis existant", "Étude de faisabilité", "MOE existant", "MOEX existant"].map((c, i) => (
                <label key={i} style={{ display: "flex", alignItems: "center", gap: 7, cursor: "pointer", color: "rgba(255,255,255,.5)", fontSize: 12.5 }}>
                  <input type="checkbox" style={{ accentColor: K.blue }} />{c}
                </label>
              ))}
            </div>
            {/* CEYNA PAY option */}
            <div style={{ marginTop: 16, padding: 14, borderRadius: 12, background: `${K.ceyna}08`, border: `1px solid ${K.ceyna}15` }}>
              <label style={{ display: "flex", alignItems: "center", gap: 9, cursor: "pointer", color: "rgba(255,255,255,.65)", fontSize: 13.5 }}>
                <input type="checkbox" style={{ accentColor: K.ceyna }} />
                <Wallet size={15} color={K.ceyna} />
                Je souhaite être accompagné sur le financement / transfert de fonds avec CEYNA PAY.
              </label>
            </div>
            {/* Message */}
            <div style={{ marginTop: 16 }}>
              <label style={{ fontSize: 11.5, fontWeight: 600, color: "rgba(255,255,255,.45)", display: "block", marginBottom: 6 }}>Message</label>
              <textarea style={{ ...fld, minHeight: 90, resize: "vertical" }} placeholder="Décrivez brièvement votre projet..." />
            </div>
            <div style={{ marginTop: 22 }}>
              <Btn onClick={() => setSent(true)} style={{ width: "100%", justifyContent: "center" }} icon={<Send size={15} />}>Envoyer ma demande</Btn>
            </div>
          </div>
        )}
        {/* Secondary */}
        <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 28, flexWrap: "wrap" }}>
          {[
            { l: "Faire analyser mon devis", i: <Calculator size={13} /> },
            { l: "Accéder à la plateforme", i: <Layout size={13} /> },
            { l: "Devenir partenaire", i: <Award size={13} /> },
          ].map((b, i) => (
            <Btn key={i} variant="secondary" onClick={() => go(i === 2 ? "partenaires" : "contact")} style={{ background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.1)", color: "#fff", fontSize: 12.5 }} icon={b.i}>{b.l}</Btn>
          ))}
        </div>
      </SectionWrap>
    );
  };

  // ═══ FOOTER ═══
  const Footer = () => (
    <footer style={{ background: K.night, padding: "48px clamp(16px,4vw,48px) 24px", borderTop: "1px solid rgba(255,255,255,.05)" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: 28, marginBottom: 36 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 9, marginBottom: 14 }}>
              <div style={{ width: 32, height: 32, borderRadius: 9, background: `linear-gradient(135deg, ${K.blue}, ${K.blueDark})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 900, color: "#fff" }}>K</div>
              <div>
                <div style={{ fontSize: 15, fontWeight: 800, color: "#fff" }}>KOMA</div>
                <div style={{ fontSize: 7, fontWeight: 700, color: "rgba(255,255,255,.35)", letterSpacing: 2.5 }}>EXPERTISE</div>
              </div>
            </div>
            <p style={{ fontSize: 12.5, color: "rgba(255,255,255,.35)", lineHeight: 1.65, maxWidth: 220 }}>
              Structurer, sécuriser et piloter vos projets immobiliers en Afrique depuis l'étranger.
            </p>
          </div>
          {[
            { t: "Navigation", links: [["Accueil", "accueil"], ["Pourquoi KOMA", "pourquoi"], ["Parcours", "parcours"], ["Plateforme", "plateforme"], ["Financement", "financement"]] },
            { t: "Solutions", links: [["Cadrage", "solutions"], ["Études", "solutions"], ["Devis", "solutions"], ["Suivi chantier", "solutions"], ["Partenaires", "partenaires"]] },
            { t: "Ressources", links: [["Cas d'usage", "cas"], ["Contact", "contact"]] },
          ].map((col, i) => (
            <div key={i}>
              <div style={{ fontSize: 11, fontWeight: 700, color: "rgba(255,255,255,.4)", textTransform: "uppercase", letterSpacing: 1, marginBottom: 14 }}>{col.t}</div>
              {col.links.map(([l, id], j) => (
                <button key={j} onClick={() => go(id)} style={{
                  display: "block", background: "none", border: "none",
                  color: "rgba(255,255,255,.4)", fontSize: 13, cursor: "pointer",
                  padding: "3px 0", fontFamily: "'DM Sans', sans-serif",
                }}>{l}</button>
              ))}
            </div>
          ))}
        </div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,.06)", paddingTop: 18, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
          <p style={{ fontSize: 11.5, color: "rgba(255,255,255,.25)" }}>© 2026 KOMA Expertise SAS — Tous droits réservés</p>
          <div style={{ display: "flex", gap: 14 }}>
            {["Mentions légales", "Confidentialité", "CGU"].map((l, i) => (
              <span key={i} style={{ fontSize: 11.5, color: "rgba(255,255,255,.25)", cursor: "pointer" }}>{l}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );

  // ═══ PAGE ROUTER ═══
  const renderPage = () => {
    switch (page) {
      case "accueil": return <><Hero /><Positioning /><WhyKoma /><Journey /><PlatformSection /><Finance /><Solutions /><Partners /><UseCases /><Trust /><Contact /><Footer /></>;
      case "pourquoi": return <><Positioning /><WhyKoma /><Trust /><Contact /><Footer /></>;
      case "parcours": return <><Journey /><UseCases /><Contact /><Footer /></>;
      case "plateforme": return <><PlatformSection /><Contact /><Footer /></>;
      case "financement": return <><Finance /><Contact /><Footer /></>;
      case "solutions": return <><Solutions /><UseCases /><Contact /><Footer /></>;
      case "partenaires": return <><Partners /><Contact /><Footer /></>;
      case "cas": return <><UseCases /><Contact /><Footer /></>;
      case "contact": return <><Contact /><Footer /></>;
      default: return <><Hero /><Positioning /><WhyKoma /><Journey /><PlatformSection /><Finance /><Solutions /><Partners /><UseCases /><Trust /><Contact /><Footer /></>;
    }
  };

  return (
    <div ref={ref} style={{
      fontFamily: "'DM Sans', 'Inter', -apple-system, sans-serif",
      background: K.white, color: K.night, minHeight: "100vh",
      overflow: "auto", maxHeight: "100vh",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;0,9..40,800;0,9..40,900;1,9..40,400&display=swap');
        *{margin:0;padding:0;box-sizing:border-box}
        ::selection{background:${K.blue}25}
        input:focus,select:focus,textarea:focus{border-color:${K.blue}!important;box-shadow:0 0 0 3px ${K.blue}18}
        button:hover{opacity:.92}
        @media(max-width:860px){
          .kv2-nav{display:none!important}
          .kv2-cta{display:none!important}
          .kv2-burger{display:block!important}
        }
        @media(min-width:861px){.kv2-burger{display:none!important}}
        ::-webkit-scrollbar{width:5px}
        ::-webkit-scrollbar-track{background:transparent}
        ::-webkit-scrollbar-thumb{background:${K.blue}25;border-radius:3px}
      `}</style>
      <Header />
      {renderPage()}
    </div>
  );
}
