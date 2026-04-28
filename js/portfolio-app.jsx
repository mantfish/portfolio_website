/* global React, ReactDOM, BOOKS, POSTS, PROJECTS */
const { useState, useEffect, useRef } = React;

// ===== TWEAKS DEFAULTS =====
const TWEAK_DEFAULTS = {
  "palette": "cream-navy",
  "displayFont": "alfa",
  "heroVariant": "rotator"
};

const PALETTES = {
  "cream-navy": { label: "Cream / Navy / Sun", cream:"#f5ecd7", "cream-deep":"#ede0c2", ink:"#0a1d3a", navy:"#0f2452", blue:"#1d3a8a", sky:"#3a8fc7", sun:"#ee5a1f", "sun-deep":"#d04a12", paper:"#faf3e2" },
  "warm-clay":  { label: "Clay / Indigo",      cream:"#f7f1e3", "cream-deep":"#efe6d0", ink:"#1a1430", navy:"#1f2bbd", blue:"#1f2bbd", sky:"#7184e0", sun:"#ee5a1f", "sun-deep":"#c84812", paper:"#fcf6e7" },
  "ice-deep":   { label: "Ice / Deep Blue",    cream:"#ede4cf", "cream-deep":"#dccfb2", ink:"#0a2540", navy:"#0a2540", blue:"#3a8fc7", sky:"#7fb8d6", sun:"#c97a3a", "sun-deep":"#9c5b22", paper:"#f0e8d1" },
  "midnight":   { label: "Midnight (dark)",    cream:"#1a1a1a", "cream-deep":"#252525", ink:"#f0e6d2", navy:"#f0e6d2", blue:"#3a8fc7", sky:"#7fb8d6", sun:"#ee7a3a", "sun-deep":"#c95a1a", paper:"#222222" },
};
const FONTS = {
  alfa:    { label: "Alfa Slab One",   stack: '"Alfa Slab One", "Times New Roman", serif' },
  bowlby:  { label: "Bowlby One SC",   stack: '"Bowlby One SC", Impact, sans-serif' },
  caprasimo:{label: "Caprasimo",       stack: '"Caprasimo", Georgia, serif' },
  rubik:   { label: "Rubik Mono One",  stack: '"Rubik Mono One", Impact, sans-serif' },
};
const HEROES = {
  rotator: "Rotating words (current style)",
  poster:  "Poster — giant type + sun & waves",
  photo:   "Full-bleed Arctic photo + overlaid type",
};

function applyPalette(key) {
  const p = PALETTES[key] || PALETTES["cream-navy"];
  const root = document.documentElement;
  Object.entries(p).forEach(([k,v]) => {
    if (k === "label") return;
    root.style.setProperty(`--${k}`, v);
  });
}
function applyFont(key) {
  const f = FONTS[key] || FONTS.alfa;
  document.documentElement.style.setProperty("--font-display", f.stack);
}

// ===== NAV =====
function Nav({ page, setPage }) {
  const items = [
    {k:"work", label:"Work"},
    {k:"books", label:"Books"},
    {k:"words", label:"Words"},
    {k:"arctic", label:"Arctic"},
    {k:"about", label:"About"},
  ];
  return (
    <nav className="nav">
      <div className="nav-inner">
        <a className="nav-mark" onClick={(e)=>{e.preventDefault(); setPage("home");}} href="#">
          <div className="mark-disc"></div>
          <div>
            <div className="nav-mark-text">DAVID OBM</div>
            <div className="nav-mark-sub">Ocean · Robotics · PhD</div>
          </div>
        </a>
        <ul className="nav-links">
          {items.map(it => (
            <li key={it.k}>
              <a
                href="#"
                className={page===it.k ? "active" : ""}
                onClick={(e)=>{e.preventDefault(); setPage(it.k); window.scrollTo(0,0);}}
              >{it.label}</a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

// ===== HERO =====
function Hero({ variant, setPage }) {
  if (variant === "poster") {
    return (
      <section className="hero">
        <div className="wrap hero-row">
          <div>
            <div className="eyebrow">Portfolio · 2025</div>
            <h1 className="hero-title" style={{fontSize:"clamp(56px, 9vw, 140px)"}}>
              OCEAN<br/>
              <span style={{color:"var(--sun)"}}>ROBOT</span><br/>
              SURFER
            </h1>
            <p className="hero-sub">PhD researcher building tools to watch the ocean change. Robots, fieldwork, and a slow love affair with cold water.</p>
            <div className="hero-cta">
              <a className="btn" href="#" onClick={(e)=>{e.preventDefault(); setPage("work");}}>See the work <Arrow/></a>
              <a className="btn btn-ghost" href="#" onClick={(e)=>{e.preventDefault(); setPage("arctic");}}>Arctic 2025</a>
            </div>
          </div>
          <div className="hero-art"><div className="poster">
            <div className="sun"></div>
            <div className="wave-stack"><div className="wave"></div><div className="wave"></div><div className="wave"></div></div>
          </div></div>
        </div>
      </section>
    );
  }
  if (variant === "photo") {
    return (
      <section className="hero" style={{padding:0}}>
        <div style={{position:"relative", height:"82vh", minHeight:560, overflow:"hidden", background:"var(--ink)"}}>
          <img src="images/photos/ice/3_ice.jpg" alt="Arctic" style={{position:"absolute", inset:0, width:"100%", height:"100%", objectFit:"cover", filter:"brightness(0.78)"}}/>
          <div style={{position:"absolute", inset:0, background:"linear-gradient(180deg, transparent 40%, rgba(10,29,58,0.85) 100%)"}}></div>
          <div className="wrap" style={{position:"absolute", inset:0, display:"flex", alignItems:"flex-end", paddingBottom:64, zIndex:2}}>
            <div>
              <div className="eyebrow" style={{color:"var(--sun)"}}>Hi, I'm David</div>
              <h1 className="hero-title" style={{color:"var(--cream)", fontSize:"clamp(56px, 8vw, 124px)"}}>
                I build robots<br/>that watch<br/><span style={{color:"var(--sun)"}}>the sea.</span>
              </h1>
              <div className="hero-cta">
                <a className="btn" style={{background:"var(--sun)", borderColor:"var(--sun)"}} href="#" onClick={(e)=>{e.preventDefault(); setPage("work");}}>See the work <Arrow/></a>
                <a className="btn btn-ghost" style={{color:"var(--cream)", borderColor:"var(--cream)"}} href="#" onClick={(e)=>{e.preventDefault(); setPage("arctic");}}>Arctic 2025</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }
  // default: rotator
  return (
    <section className="hero">
      <div className="wrap hero-row">
        <div>
          <div className="eyebrow">Hi, I'm David</div>
          <h1 className="hero-title">
            I'm into<br/>
            <Rotator words={["the ocean","robotics","sustainability","the arctic","cold water","film"]}/>
          </h1>
          <p className="hero-sub">PhD candidate at the Technical University of Denmark, building ocean observation tools. I write a little, read a lot, take pictures on film, and chase cold water when I can.</p>
          <div className="hero-cta">
            <a className="btn" href="#" onClick={(e)=>{e.preventDefault(); setPage("work");}}>See the work <Arrow/></a>
            <a className="btn btn-ghost" href="#" onClick={(e)=>{e.preventDefault(); setPage("arctic");}}>Arctic 2025</a>
          </div>
        </div>
        <div className="hero-art"><div className="poster">
          <div className="sun"></div>
          <div className="wave-stack"><div className="wave"></div><div className="wave"></div><div className="wave"></div></div>
        </div></div>
      </div>
    </section>
  );
}
const Arrow = () => <svg width="14" height="14" viewBox="0 0 14 14"><path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>;

function Rotator({ words }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI(p => (p+1) % words.length), 2400);
    return () => clearInterval(t);
  }, [words.length]);
  return (
    <span className="word-rotator" style={{display:"inline-block", minWidth:"7ch"}}>
      <span key={i} style={{display:"inline-block", animation:"wordIn 0.5s ease"}}>{words[i]}</span>
    </span>
  );
}

// ===== ARCTIC TEASER (home) =====
function ArcticTeaser({ setPage }) {
  return (
    <section className="section">
      <div className="wrap">
        <div className="arctic-teaser">
          <div className="ic-img"><img src="images/photos/ice/4_ice.jpg" alt="Arctic ice"/></div>
          <div className="ic-text">
            <div>
              <div className="ic-eyebrow">Featured · 2025</div>
              <h3>The Arctic,<br/>by ship.</h3>
              <p>Six weeks aboard a Canadian icebreaker on the 2025 Canada–Sweden Arctic Ocean expedition. Here are the photos and the field notes.</p>
              <div className="coords">
                <span>81°27′ N</span>
                <span>14°06′ E</span>
                <span>Aug — Sep 2025</span>
              </div>
            </div>
            <div className="ic-cta">
              <a className="btn" style={{background:"var(--sun)", borderColor:"var(--sun)"}} href="#" onClick={(e)=>{e.preventDefault(); setPage("arctic");}}>Read the feature <Arrow/></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ===== BOOKS =====
function BookCover({ book }) {
  return (
    <div className="book-cover" style={{background: book.bg, color: book.fg}}>
      <div className="book-art">
        <div>
          <div className="book-title" style={{color: book.fg}}>{book.title}</div>
        </div>
        <div style={{display:"flex", justifyContent:"space-between", alignItems:"flex-end"}}>
          <div className="book-author" style={{color: book.fg}}>{book.author}</div>
          <div style={{width:18, height:18, borderRadius:"50%", background: book.accent, flexShrink:0}}></div>
        </div>
      </div>
    </div>
  );
}
function Books({ limit }) {
  const list = limit ? BOOKS.slice(0, limit) : BOOKS;
  const rotations = useRef(list.map(() => (Math.random() * 6 - 3).toFixed(2)));
  return (
    <section className="section">
      <div className="wrap">
        <div className="section-head">
          <div>
            <div className="eyebrow">Reading list</div>
            <h2 className="section-title">Books on<br/>the desk.</h2>
          </div>
          <div className="section-meta">{list.length} titles · hover for notes</div>
        </div>
        <div className="books-bg">
          <div className="books-grid">
            {list.map((b, i) => (
              <div key={i} className="book" style={{transform: `rotate(${rotations.current[i]}deg)`}}>
                <BookCover book={b}/>
                <div className="book-meta">
                  <div className="book-meta-title">{b.title}</div>
                  <div className="book-meta-author">{b.author}</div>
                </div>
                <div className="book-hover">
                  <span className="book-hover-title">{b.title}</span>
                  {b.summary}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ===== WORK GRID =====
function Work({ embedded }) {
  const [filter, setFilter] = useState("all");
  const [openIdx, setOpenIdx] = useState(null);
  const filters = ["all","hardware","software","publication","design","arctic"];
  const visible = filter === "all" ? PROJECTS : PROJECTS.filter(p => p.tags.includes(filter));

  const cols = 3;
  const rows = [];
  for (let i = 0; i < visible.length; i += cols) rows.push(visible.slice(i, i + cols));

  return (
    <section className="section" id="work">
      <div className="wrap">
        <div className="section-head">
          <div>
            <div className="eyebrow">Selected work</div>
            <h2 className="section-title">{embedded ? "Things I've built." : "Work."}</h2>
          </div>
          <div className="section-meta">{PROJECTS.length} projects · click to expand</div>
        </div>
        <div className="filters">
          {filters.map(f => (
            <button key={f} className={"filter-chip " + (filter===f?"active":"")} onClick={()=>{setFilter(f); setOpenIdx(null);}}>{f}</button>
          ))}
        </div>

        {rows.map((row, rIdx) => {
          const openInRow = row.findIndex((_, i) => (rIdx*cols + i) === openIdx);
          const openProject = openInRow >= 0 ? row[openInRow] : null;
          return (
            <React.Fragment key={rIdx}>
              <div className="work-grid">
                {row.map((p, i) => {
                  const idx = rIdx*cols + i;
                  const isOpen = idx === openIdx;
                  return (
                    <a
                      key={i}
                      className={"work-card " + (isOpen ? "is-open" : "")}
                      href="#"
                      onClick={e=>{e.preventDefault(); setOpenIdx(isOpen ? null : idx);}}
                    >
                      <img src={p.img} alt={p.title}/>
                      <div className="work-card-overlay">
                        <div className="work-card-title">{p.title}</div>
                        <div className="work-card-tags">{(p.tags || []).join(" · ")}</div>
                      </div>
                      {isOpen && <div className="work-card-marker"></div>}
                    </a>
                  );
                })}
              </div>
              {openProject && (
                <div className="work-expand">
                  <button className="work-expand-close" onClick={()=>setOpenIdx(null)} aria-label="Close">×</button>
                  <div className="work-expand-grid">
                    <div className="work-expand-text">
                      <div className="eyebrow" style={{color:"var(--sun)"}}>{openProject.role || ""}</div>
                      <h3 className="work-expand-title">{openProject.title}</h3>
                      <p className="work-expand-blurb">{openProject.blurb || ""}</p>
                      <div className="work-expand-stack">
                        {(openProject.stack || []).map((s, si) => <span key={si} className="stack-pill">{s}</span>)}
                      </div>
                      <div className="work-expand-tags">{(openProject.tags || []).map(t=>"#"+t).join("  ")}</div>
                    </div>
                    <div className="work-expand-gallery">
                      {(openProject.gallery || [openProject.img]).map((g, gi) => (
                        <div key={gi} className={"gallery-img g" + (gi % 4)}><img src={g} alt=""/></div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </section>
  );
}

// ===== WORDS / BLOG =====
function Words() {
  return (
    <section className="section">
      <div className="wrap">
        <div className="section-head">
          <div>
            <div className="eyebrow">Words</div>
            <h2 className="section-title">Field notes &amp;<br/>occasional essays.</h2>
          </div>
          <div className="section-meta">Coming soon · {POSTS.length} drafts</div>
        </div>
        <div className="words-grid">
          {POSTS.map((p,i)=>(
            <article key={i} className={"word-card " + (p.draft?"draft":"")}>
              <div className="word-card-date">{p.date}</div>
              <h3 className="word-card-title">{p.title}</h3>
              <p className="word-card-excerpt">{p.excerpt}</p>
              <div className="word-card-meta">{p.tags.map(t=>"#"+t).join("  ")}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// ===== ABOUT =====
function About() {
  return (
    <section className="about" id="about">
      <div className="about-sun"></div>
      <div className="wrap">
        <div className="section-head">
          <div>
            <div className="eyebrow" style={{color:"var(--sun)"}}>About</div>
            <h2 className="section-title">Who, why, where.</h2>
          </div>
          <div className="section-meta">Copenhagen · 2025</div>
        </div>
        <div className="about-grid-3">
          <div className="about-portrait">
            <div className="portrait-frame">
              <div className="portrait-placeholder">
                <div className="portrait-disc"></div>
                <div className="portrait-label">HEADSHOT<br/>GOES HERE</div>
              </div>
            </div>
            <div className="portrait-caption">Add a film-camera self-portrait, a deck shot from the icebreaker, or a wetsuit-and-board photo — whatever feels most you.</div>
          </div>
          <div>
            <p>
              I'm finishing a PhD at the <b>Technical University of Denmark</b>, working on <b>ocean observation technology</b> — small autonomous platforms that drift, profile, and watch the sea change. Before that I read Information, Control and Mechanical Engineering at <b>Cambridge</b>.
            </p>
            <p>
              I love cold water, the Arctic in particular, and spend a lot of time thinking about how to measure things that don't want to be measured. When I'm not in the lab I'm usually in a bookshop, on a film camera, or chasing waves somewhere unreasonably cold.
            </p>
          </div>
          <div className="about-links">
            <a className="about-link" href="mailto:ddyob@dtu.dk"><span>Email</span><span>ddyob@dtu.dk →</span></a>
            <a className="about-link" href="https://orcid.org/0009-0000-0574-5683" target="_blank"><span>ORCiD</span><span>→</span></a>
            <a className="about-link" href="https://github.com/mantfish" target="_blank"><span>GitHub</span><span>@mantfish →</span></a>
            <a className="about-link" href="#"><span>CV</span><span>PDF →</span></a>
          </div>
        </div>
      </div>
    </section>
  );
}

// ===== ARCTIC FEATURE PAGE =====
function ArcticFeature() {
  return (
    <div className="page">
      <section className="feature-hero">
        <img src="images/photos/ice/4_ice.jpg" alt="Arctic ice"/>
        <div className="wrap feature-hero-text">
          <div className="ic-eyebrow">Field report · Aug–Sep 2025</div>
          <h1>Six weeks<br/>on the ice.</h1>
          <div className="meta-strip">
            <span>Expedition <b>Canada–Sweden AO 2025</b></span>
            <span>Vessel <b>CCGS Amundsen</b></span>
            <span>Furthest north <b>81°27′ N</b></span>
            <span>Days at sea <b>43</b></span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap-narrow">
          <div className="feature-body first-letter">
            <p>The first time you see real ice from a ship's deck, you understand why explorers used to write whole books about it. It is not white. It is forty colours of blue, green, and bone. It moves. It hums and cracks at night.</p>
            <p>I joined the 2025 Canada–Sweden Arctic Ocean expedition aboard the icebreaker as a field engineer for the tethered profiling floats project. My job was to deploy and recover small autonomous platforms that hang from the underside of the ice and measure the ocean below. They worked, mostly. The Arctic has a way of finding the one connector you didn't tape properly.</p>
          </div>
        </div>
      </section>

      <section className="wrap">
        <div className="gallery-mosaic">
          <img className="gm-1" src="images/photos/ice/3_ice.jpg" alt=""/>
          <img className="gm-2" src="images/photos/ice/5_ice.jpg" alt=""/>
          <img className="gm-3" src="images/photos/ice/6_ice.jpg" alt=""/>
          <img className="gm-4" src="images/photos/ice/8_ice.jpg" alt=""/>
          <img className="gm-5" src="images/photos/ice/9_ice.jpg" alt=""/>
          <img className="gm-6" src="images/photos/ice/2_ice.jpg" alt=""/>
          <img className="gm-7" src="images/photos/ice/7_ice.jpg" alt=""/>
        </div>
      </section>

      <div className="wrap">
        <p className="feature-pull">"The ship rolled. The ice didn't. After a while you start to think the ice is the thing that's still, and everything else is moving around it."</p>
      </div>

      <section className="section">
        <div className="wrap-narrow">
          <div className="feature-body">
            <p>More to come — I'm still pulling photos off rolls of film and writing up the field notes. If you want to know more about the science side, the project page is <a href="TetheredProfilers.html" style={{color:"var(--sun)", fontWeight:600}}>here</a>.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

// ===== HOME =====
function Home({ heroVariant, setPage }) {
  return (
    <div className="page">
      <Hero variant={heroVariant} setPage={setPage}/>
      <Work embedded/>
      <div className="wrap"><div className="wave-divider"></div></div>
      <ArcticTeaser setPage={setPage}/>
      <div className="wrap"><div className="wave-divider"></div></div>
      <Books limit={8}/>
      <About/>
    </div>
  );
}

// ===== APP =====
function App() {
  const [tweaks, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [page, setPage] = useState("home");

  useEffect(() => { applyPalette(tweaks.palette); }, [tweaks.palette]);
  useEffect(() => { applyFont(tweaks.displayFont); }, [tweaks.displayFont]);

  let content;
  switch (page) {
    case "books":  content = <div className="page"><Books/></div>; break;
    case "work":   content = <div className="page"><Work/></div>; break;
    case "words":  content = <div className="page"><Words/></div>; break;
    case "about":  content = <div className="page"><About/></div>; break;
    case "arctic": content = <ArcticFeature/>; break;
    default:       content = <Home heroVariant={tweaks.heroVariant} setPage={setPage}/>;
  }

  return (
    <>
      <Nav page={page} setPage={setPage}/>
      {content}
      <footer className="footer">
        <div className="footer-inner">
          <span>© David OBM · 2025</span>
          <span>Made with salt water</span>
        </div>
      </footer>

      <TweaksPanel title="Tweaks">
        <TweakSection label="Palette">
          <TweakRadio
            value={tweaks.palette}
            onChange={(v)=>setTweak("palette", v)}
            options={Object.entries(PALETTES).map(([k,v])=>({value:k, label:v.label}))}
          />
        </TweakSection>
        <TweakSection label="Display font">
          <TweakRadio
            value={tweaks.displayFont}
            onChange={(v)=>setTweak("displayFont", v)}
            options={Object.entries(FONTS).map(([k,v])=>({value:k, label:v.label}))}
          />
        </TweakSection>
        <TweakSection label="Homepage hero">
          <TweakRadio
            value={tweaks.heroVariant}
            onChange={(v)=>setTweak("heroVariant", v)}
            options={Object.entries(HEROES).map(([k,label])=>({value:k, label}))}
          />
        </TweakSection>
      </TweaksPanel>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App/>);
