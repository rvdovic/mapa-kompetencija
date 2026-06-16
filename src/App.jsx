import { useState } from "react";

const COLORS = {
  pred: "#1a3a5c",
  predLight: "#2e5f8a",
  dip: "#1d6b4f",
  dipLight: "#2e8f6a",
  dok: "#7b3f00",
  dokLight: "#a05a1a",
  accent: "#f0c040",
  bg: "#0f1e2e",
  bgCard: "#162535",
  text: "#e8f0f8",
  textMuted: "#8aafc8",
  border: "#2a4a6a",
};

const dokColors = {
  DR1: "#e05252", DR2: "#9b59b6", DR3: "#1abc9c",
  DR4: "#e67e22", DR5: "#3498db", DR6: "#2ecc71"
};

const dokMap = {
  "AI istraživanje": "DR1",
  "Programiranje i alati": "DR2",
  "Robotika": "DR3",
  "Generativni sustavi": "DR4",
  "Digital Twins": "DR5",
  "GIS/CIM": "DR5",
  "Etika i epistemologija": "DR6",
};

const data = {
  preddiplomski: [
    {
      id: "P1", naziv: "Digitalne tehnologije 1",
      podnaziv: "Od 2D dokumentacije do 3D modeliranja",
      tema: "2D CAD → GIS logika → Konceptualno 3D → Osnove složenog 3D",
      ishodi: [
        { text: "Izraditi točnu 2D tehničku dokumentaciju (tlocrti, presjeci, pročelja) prema arhitektonskim standardima", dok: null },
        { text: "Organizirati crtež korištenjem slojeva, atributa i standardnih grafičkih elemenata", dok: null },
        { text: "Razumjeti vezu između atributnih podataka i prostornih entiteta kao osnovu prostorno-informacijske logike", dok: "GIS/CIM" },
        { text: "Snalaziti se u 3D digitalnom prostoru i izraditi jednostavne konceptualne modele", dok: null },
        { text: "Primijeniti osnove složenog 3D modeliranja za izradu arhitektonskih oblika srednje složenosti", dok: null },
        { text: "Pripremiti 2D i 3D dokumentaciju za prezentaciju i ispis", dok: null },
      ]
    },
    {
      id: "P2", naziv: "Digitalne tehnologije 2",
      podnaziv: "BIM i vizualizacija",
      tema: "BIM + Vizualizacija + Uvod u AI vizualizaciju",
      ishodi: [
        { text: "Objasniti osnovne pojmove BIM metodologije i primijeniti ih u izradi arhitektonskog modela", dok: "Digital Twins" },
        { text: "Izraditi osnovni BIM model građevine i generirati iz njega 2D tehničku dokumentaciju", dok: null },
        { text: "Organizirati projekt kroz poglede, layoute i osnovnu projektnu dokumentaciju", dok: null },
        { text: "Izraditi vizualizaciju arhitektonskog modela kroz kontrolu kadra, svjetla i materijala", dok: null },
        { text: "Pripremiti i prikazati arhitektonski model za vizualizaciju u realnom vremenu", dok: null },
        { text: "Prepoznati i usporediti razine vizualne interpretacije — od dijagramskog prikaza do fotorealizma", dok: null },
        { text: "Koristiti AI alate za generiranje vizualnih referenci i potporu u razvoju arhitektonskog koncepta", dok: "AI istraživanje" },
      ]
    }
  ],
  diplomski: [
    {
      id: "D1", naziv: "Disruptivne digitalne tehnologije 1",
      podnaziv: "Napredni BIM, simulacije i Digital Twins",
      tema: "Napredni BIM + Simulacije + Digital Twins (BIM/CIM)",
      ishodi: [
        { text: "Razviti kompleksan BIM model s naprednim funkcijama parametarskog modeliranja i otvorene razmjene podataka (IFC)", dok: null },
        { text: "Koordinirati arhitektonski model s konstruktivnim i instalacijskim disciplinama", dok: null },
        { text: "Primijeniti simulacijske alate za evaluaciju konstrukcijskih, energetskih i okolišnih performansi modela", dok: null },
        { text: "Vrednovati uglični otisak građevine kroz analizu materijala i energetskih sustava", dok: null },
        { text: "Razumjeti koncept Digital Twin-a kao dinamičkog informacijskog sustava koji povezuje fizički objekt s digitalnim modelom", dok: "Digital Twins" },
        { text: "Primijeniti prostorno-informacijske alate za analizu i modeliranje urbanog konteksta (GIS/CIM)", dok: "GIS/CIM" },
        { text: "Integrirati BIM i CIM pristupe u kontekstu planiranja i upravljanja prostorom", dok: null },
        { text: "Razumjeti osnovne principe real-time podatkovnih tokova kao osnovu za napredne Digital Twin sustave", dok: "Digital Twins" },
      ]
    },
    {
      id: "D2", naziv: "Disruptivne digitalne tehnologije 2",
      podnaziv: "Napredna vizualizacija i imerzivne tehnologije",
      tema: "Napredna vizualizacija + AI + AR/VR/XR + Rasterska grafika",
      ishodi: [
        { text: "Razviti kompleksan vizualizacijski workflow od informacijskog modela do finalnog prikaza", dok: null },
        { text: "Primijeniti alate umjetne inteligencije za iterativno poboljšanje arhitektonskog prikaza", dok: "AI istraživanje" },
        { text: "Uvesti i pripremiti arhitektonski model za imerzivno prostorno okruženje (VR/AR/XR)", dok: null },
        { text: "Koristiti imerzivne tehnologije za prostornu analizu i komunikaciju projekta", dok: null },
        { text: "Kritički vrednovati različite medije arhitektonske prezentacije — autorstvo, AI bias, ovisnost o alatu", dok: "Etika i epistemologija" },
        { text: "Izraditi koherentnu prezentacijsku strategiju koja kombinira statičke, animirane i interaktivne prikaze", dok: null },
        { text: "Primijeniti tehnike obrade i kolažiranja rasterske grafike u izradi arhitektonskih vizualizacija i prezentacijskih materijala", dok: null },
      ]
    },
    {
      id: "D3", naziv: "Disruptivne digitalne tehnologije 3",
      podnaziv: "Parametričko modeliranje i digitalna proizvodnja",
      tema: "Parametričko modeliranje + Digitalna proizvodnja + Design thinking",
      ishodi: [
        { text: "Primijeniti logiku parametarskog i generativnog modeliranja za kontrolu i variranje arhitektonske geometrije", dok: "Generativni sustavi" },
        { text: "Izgraditi proceduralne modele definiranjem odnosa između parametara, pravila i geometrijskih transformacija", dok: null },
        { text: "Analizirati utjecaj varijacija ulaznih parametara na oblik, prostor i performanse modela", dok: null },
        { text: "Pripremiti digitalni model za aditivnu i/ili subtraktivnu digitalnu proizvodnju", dok: null },
        { text: "Razumjeti vezu između parametarskog modela i fizičke izvedbe", dok: "Robotika" },
        { text: "Integrirati parametarsko razmišljanje u projektni proces kao alat za istraživanje i optimizaciju oblika", dok: null },
        { text: "Primijeniti design thinking okvir kao strukturu za iterativno istraživanje i vrednovanje parametarskih projektnih rješenja", dok: null },
        { text: "Identificirati i uključiti relevantne dionike i kontekstualne čimbenike u proces računalno podržanog oblikovanja", dok: null },
        { text: "Razumjeti osnove skriptiranja kao proširenje parametarskog modeliranja", dok: "Programiranje i alati" },
        { text: "Upoznati se s osnovama robotske fabricacije kao proširenja digitalne proizvodnje", dok: "Robotika" },
      ]
    }
  ],
  doktorski: [
    { id: "DR1", naziv: "AI kao istraživački medij", opis: "Generativni sustavi, LLM u projektiranju, razvoj i kritička evaluacija modela" },
    { id: "DR2", naziv: "Programiranje i razvoj alata", opis: "Skriptiranje, pluginovi, algoritmi kao istraživački doprinos" },
    { id: "DR3", naziv: "Robotika i napredna fabricacija", opis: "Robotska izvedba, materijalna istraživanja, napredna digitalna proizvodnja" },
    { id: "DR4", naziv: "Generativni i evolucijski sustavi", opis: "Topology optimization, ML u optimizaciji oblika i prostora" },
    { id: "DR5", naziv: "Digital Twins — istraživačka razina", opis: "Real-time senzori, prediktivni modeli, urbana inteligencija" },
    { id: "DR6", naziv: "Etika i epistemologija", opis: "Autorstvo, AI bias, što znači projektirati kroz računalo" },
  ]
};

function DocTag({ dokKey, active, setActive, setHovered, globalActive }) {
  const drId = dokMap[dokKey];
  const color = dokColors[drId];
  return (
    <span
      onClick={(e) => { e.stopPropagation(); setActive(globalActive === drId ? null : drId); }}
      onMouseEnter={() => !globalActive && setHovered(drId)}
      onMouseLeave={() => !globalActive && setHovered(null)}
      style={{
        display: "inline-flex", alignItems: "center", gap: "3px",
        fontSize: "9px", padding: "1px 6px", borderRadius: "8px", marginLeft: "5px",
        background: active ? color : color + "28",
        color: active ? "#fff" : color,
        border: `1px solid ${color}`,
        fontWeight: 700, cursor: "pointer", transition: "all 0.15s",
        verticalAlign: "middle", whiteSpace: "nowrap",
      }}
    >↗ {dokKey}</span>
  );
}

function IshodItem({ ish, i, accentColor, highlighted, setActive, setHovered, globalActive }) {
  const isHL = ish.dok && highlighted === dokMap[ish.dok];
  return (
    <div style={{
      display: "flex", alignItems: "flex-start", gap: "6px",
      padding: "5px 7px", borderRadius: "5px",
      background: isHL ? (dokColors[dokMap[ish.dok]] + "18") : "transparent",
      border: isHL ? `1px solid ${dokColors[dokMap[ish.dok]]}35` : "1px solid transparent",
      transition: "all 0.15s",
    }}>
      <span style={{ color: accentColor, fontSize: "10px", fontWeight: 700, minWidth: "16px", marginTop: "2px" }}>{i + 1}.</span>
      <span style={{ fontSize: "12px", color: isHL ? COLORS.text : COLORS.textMuted, lineHeight: 1.45, flex: 1 }}>
        {ish.text}
        {ish.dok && (
          <DocTag
            dokKey={ish.dok} active={isHL}
            setActive={setActive} setHovered={setHovered} globalActive={globalActive}
          />
        )}
      </span>
    </div>
  );
}

function KolegijCard({ k, accentColor, borderColor, highlighted, setActive, setHovered, globalActive }) {
  return (
    <div style={{
      background: COLORS.bgCard,
      border: `1px solid ${borderColor}`,
      borderTop: `3px solid ${accentColor}`,
      borderRadius: "8px", padding: "14px",
    }}>
      <div style={{ marginBottom: "10px" }}>
        <div style={{ fontSize: "10px", color: accentColor, fontWeight: 800, letterSpacing: "0.1em", textTransform: "uppercase" }}>{k.id}</div>
        <div style={{ fontSize: "14px", fontWeight: 700, color: COLORS.text, lineHeight: 1.25, marginTop: "2px" }}>{k.naziv}</div>
        <div style={{ fontSize: "11px", color: COLORS.textMuted, marginTop: "2px" }}>{k.podnaziv}</div>
        <div style={{ fontSize: "10px", color: accentColor, marginTop: "6px", padding: "3px 8px", background: accentColor + "15", borderRadius: "4px" }}>
          {k.tema}
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
        {k.ishodi.map((ish, i) => (
          <IshodItem key={i} ish={ish} i={i} accentColor={accentColor}
            highlighted={highlighted} setActive={setActive}
            setHovered={setHovered} globalActive={globalActive} />
        ))}
      </div>
    </div>
  );
}

function DoktorskiCard({ dr, highlighted, setActive, setHovered, globalActive, compact }) {
  const isHL = highlighted === dr.id;
  const color = dokColors[dr.id];
  return (
    <div
      onClick={() => setActive(globalActive === dr.id ? null : dr.id)}
      onMouseEnter={() => !globalActive && setHovered(dr.id)}
      onMouseLeave={() => !globalActive && setHovered(null)}
      style={{
        background: isHL ? color + "20" : COLORS.bgCard,
        border: `2px solid ${isHL ? color : color + "44"}`,
        borderRadius: "8px", padding: compact ? "10px 12px" : "14px 16px",
        cursor: "pointer", transition: "all 0.15s",
        transform: isHL ? (compact ? "translateX(-2px)" : "translateY(-2px)") : "none",
        boxShadow: isHL ? `0 4px 20px ${color}25` : "none",
      }}
    >
      <div style={{ fontSize: "9px", color, fontWeight: 800, letterSpacing: "0.1em", marginBottom: "3px" }}>{dr.id}</div>
      <div style={{ fontSize: compact ? "12px" : "13px", fontWeight: 700, color: isHL ? COLORS.text : COLORS.textMuted, lineHeight: 1.3, marginBottom: "4px" }}>
        {dr.naziv}
      </div>
      <div style={{ fontSize: "11px", color: COLORS.textMuted, lineHeight: 1.4 }}>{dr.opis}</div>
      {isHL && (
        <div style={{ marginTop: "6px", fontSize: "9px", color, fontWeight: 600 }}>✓ Aktivni filter — klikni za reset</div>
      )}
    </div>
  );
}

// ---- VERTICAL LAYOUT ----
function VerticalLayout({ highlighted, setActive, setHovered, globalActive }) {
  const sectionHeader = (num, label, color) => (
    <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "14px" }}>
      <div style={{ height: "2px", flex: 1, background: `linear-gradient(90deg, ${color}, transparent)` }} />
      <div style={{ fontSize: "12px", fontWeight: 800, color, letterSpacing: "0.1em", textTransform: "uppercase", whiteSpace: "nowrap" }}>
        {num} {label}
      </div>
      <div style={{ height: "2px", flex: 1, background: `linear-gradient(270deg, ${color}, transparent)` }} />
    </div>
  );

  return (
    <div>
      {/* Preddiplomski */}
      <div style={{ marginBottom: "24px" }}>
        {sectionHeader("①", "Preddiplomski studij", COLORS.predLight)}
        <div style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
          {data.preddiplomski.map(k => (
            <div key={k.id} style={{ flex: "1 1 320px", minWidth: "280px" }}>
              <KolegijCard k={k} accentColor={COLORS.predLight} borderColor={COLORS.pred}
                highlighted={highlighted} setActive={setActive} setHovered={setHovered} globalActive={globalActive} />
            </div>
          ))}
        </div>
      </div>
      <div style={{ textAlign: "center", color: COLORS.textMuted, fontSize: "22px", margin: "4px 0 20px" }}>↓</div>

      {/* Diplomski */}
      <div style={{ marginBottom: "24px" }}>
        {sectionHeader("②", "Diplomski studij", COLORS.dipLight)}
        <div style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
          {data.diplomski.map(k => (
            <div key={k.id} style={{ flex: "1 1 300px", minWidth: "280px" }}>
              <KolegijCard k={k} accentColor={COLORS.dipLight} borderColor={COLORS.dip}
                highlighted={highlighted} setActive={setActive} setHovered={setHovered} globalActive={globalActive} />
            </div>
          ))}
        </div>
      </div>
      <div style={{ textAlign: "center", color: COLORS.textMuted, fontSize: "22px", margin: "4px 0 20px" }}>↓</div>

      {/* Doktorski */}
      <div>
        {sectionHeader("③", "Doktorski studij — istraživačke teme", COLORS.dokLight)}
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
          {data.doktorski.map(dr => (
            <div key={dr.id} style={{ flex: "1 1 200px", minWidth: "180px" }}>
              <DoktorskiCard dr={dr} highlighted={highlighted} setActive={setActive}
                setHovered={setHovered} globalActive={globalActive} compact={false} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ---- HORIZONTAL LAYOUT ----
function HorizontalLayout({ highlighted, setActive, setHovered, globalActive }) {
  const colHeader = (num, label, color) => (
    <div style={{
      fontSize: "11px", fontWeight: 800, letterSpacing: "0.1em",
      textTransform: "uppercase", color,
      borderBottom: `2px solid ${color}`,
      paddingBottom: "6px", marginBottom: "10px",
    }}>{num} {label}</div>
  );

  return (
    <div style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
      {/* Preddiplomski */}
      <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: "10px" }}>
        {colHeader("①", "Preddiplomski", COLORS.predLight)}
        {data.preddiplomski.map(k => (
          <KolegijCard key={k.id} k={k} accentColor={COLORS.predLight} borderColor={COLORS.pred}
            highlighted={highlighted} setActive={setActive} setHovered={setHovered} globalActive={globalActive} />
        ))}
      </div>

      <div style={{ display: "flex", alignItems: "center", paddingTop: "32px", color: COLORS.textMuted, fontSize: "20px", flexShrink: 0 }}>→</div>

      {/* Diplomski */}
      <div style={{ flex: 1.3, minWidth: 0, display: "flex", flexDirection: "column", gap: "10px" }}>
        {colHeader("②", "Diplomski", COLORS.dipLight)}
        {data.diplomski.map(k => (
          <KolegijCard key={k.id} k={k} accentColor={COLORS.dipLight} borderColor={COLORS.dip}
            highlighted={highlighted} setActive={setActive} setHovered={setHovered} globalActive={globalActive} />
        ))}
      </div>

      <div style={{ display: "flex", alignItems: "center", paddingTop: "32px", color: COLORS.textMuted, fontSize: "20px", flexShrink: 0 }}>→</div>

      {/* Doktorski */}
      <div style={{ flex: 0.7, minWidth: 0, display: "flex", flexDirection: "column", gap: "10px" }}>
        {colHeader("③", "Doktorski", COLORS.dokLight)}
        {data.doktorski.map(dr => (
          <DoktorskiCard key={dr.id} dr={dr} highlighted={highlighted} setActive={setActive}
            setHovered={setHovered} globalActive={globalActive} compact={true} />
        ))}
      </div>
    </div>
  );
}

// ---- MAIN APP ----
export default function App() {
  const [active, setActive] = useState(null);
  const [hovered, setHovered] = useState(null);
  const [layout, setLayout] = useState("vertical");
  const highlighted = active || hovered;

  return (
    <div style={{
      background: COLORS.bg, minHeight: "100vh",
      fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif",
      color: COLORS.text, padding: "20px 20px 40px",
    }}>
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: "24px" }}>
        <div style={{ fontSize: "10px", letterSpacing: "0.15em", color: COLORS.accent, textTransform: "uppercase", fontWeight: 700, marginBottom: "5px" }}>
          Kabinet za primjenu računala
        </div>
        <h1 style={{ fontSize: "20px", fontWeight: 800, color: COLORS.text, margin: "0 0 4px" }}>
          Mapa kompetencija i ishoda učenja
        </h1>
        <div style={{ fontSize: "11px", color: COLORS.textMuted, marginBottom: "14px" }}>
          Klikni na doktorsku temu ili tag ↗ za prikaz veza kroz sve razine
        </div>

        {/* Layout toggle */}
        <div style={{ display: "inline-flex", background: "#0d1a27", border: `1px solid ${COLORS.border}`, borderRadius: "8px", padding: "3px", gap: "2px" }}>
          {[
            { key: "vertical", label: "↕ Vertikalni prikaz" },
            { key: "horizontal", label: "↔ Horizontalni prikaz" },
          ].map(opt => (
            <button
              key={opt.key}
              onClick={() => setLayout(opt.key)}
              style={{
                padding: "6px 14px", borderRadius: "6px", border: "none",
                fontSize: "11px", fontWeight: 600, cursor: "pointer",
                background: layout === opt.key ? COLORS.accent : "transparent",
                color: layout === opt.key ? "#0f1e2e" : COLORS.textMuted,
                transition: "all 0.15s",
              }}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      {layout === "vertical"
        ? <VerticalLayout highlighted={highlighted} setActive={setActive} setHovered={setHovered} globalActive={active} />
        : <HorizontalLayout highlighted={highlighted} setActive={setActive} setHovered={setHovered} globalActive={active} />
      }

      {/* Footer legend */}
      <div style={{ marginTop: "24px", display: "flex", justifyContent: "center", gap: "16px", flexWrap: "wrap" }}>
        {data.doktorski.map(dr => {
          const color = dokColors[dr.id];
          const isHL = highlighted === dr.id;
          return (
            <div key={dr.id}
              onClick={() => setActive(active === dr.id ? null : dr.id)}
              onMouseEnter={() => !active && setHovered(dr.id)}
              onMouseLeave={() => !active && setHovered(null)}
              style={{ display: "flex", alignItems: "center", gap: "5px", fontSize: "10px", color: isHL ? COLORS.text : COLORS.textMuted, cursor: "pointer" }}
            >
              <div style={{ width: "10px", height: "10px", borderRadius: "2px", background: color, flexShrink: 0, opacity: isHL ? 1 : 0.6 }} />
              {dr.naziv}
            </div>
          );
        })}
      </div>
    </div>
  );
}
