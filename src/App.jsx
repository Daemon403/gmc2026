import { useState, useEffect, useRef, useCallback, createElement as h } from 'react';

import './index.css';

const NAV = [
  [
    "about",
    "About"
  ],
  [
    "vision",
    "Vision"
  ],
  [
    "highlights",
    "Highlights"
  ],
  [
    "masterclass",
    "Masterclass"
  ],
  [
    "impact",
    "Impact"
  ],
  [
    "gallery",
    "Gallery"
  ],
  [
    "videos",
    "Videos"
  ]
];

const PILLARS = [
  [
    "Enterprise development",
    "Helping entrepreneurs build structured, sustainable and growth-oriented businesses."
  ],
  [
    "Innovation",
    "Encouraging creative thinking, technology adoption and solutions to real-world problems."
  ],
  [
    "Opportunity creation",
    "Connecting businesses to opportunities, partnerships, resources and potential funding."
  ],
  [
    "Collaboration",
    "Building meaningful relationships among entrepreneurs, professionals, investors and institutions."
  ],
  [
    "Economic impact",
    "Contributing to job creation, wealth generation and the growth of local businesses."
  ],
  [
    "Global competitiveness",
    "Preparing African businesses to compete, collaborate and thrive beyond their immediate markets."
  ]
];

const HI = [
  [
    "🎤",
    "The Business Pitching Arena",
    "Ideas deserve more than applause. They deserve opportunities. Fifteen businesses took the stage to present their ideas, demonstrate their potential and compete for a share of the ₦10 million Business Grants Programme."
  ],
  [
    "💰",
    "₦10 Million Business Grants Programme",
    "A commitment to supporting promising businesses. Through the business pitching initiative, selected winners were positioned to receive financial support from the ₦10 million grant fund to strengthen and grow their businesses."
  ],
  [
    "🚀",
    "STARPLUX Official Launch",
    "A new chapter in business technology. GMC 2026 provided the platform for the official unveiling of STARPLUX, a business management solution designed to help businesses track, manage and grow with greater visibility and control."
  ],
  [
    "🤝",
    "Unveiling of PAL-J PRESS Foundation",
    "Beyond business. Beyond profit. Towards purpose. The conference also witnessed the unveiling of PAL-J PRESS FOUNDATION, marking a commitment to extending impact beyond enterprise and contributing to community development."
  ],
  [
    "🛍️",
    "Business Exhibitions",
    "Products, services, ideas and innovations came together in one space, giving businesses an opportunity to showcase their offerings and connect with potential customers and partners."
  ],
  [
    "💬",
    "Networking and Knowledge Sharing",
    "Because sometimes, one conversation can change the direction of a business. GMC created room for entrepreneurs, professionals, business leaders and innovators to connect, exchange ideas and explore new possibilities."
  ]
];

const TOPICS = [
  "Building a properly structured business",
  "Developing strong business models",
  "Improving business operations and management",
  "Positioning businesses for funding and investment opportunities",
  "Leveraging technology for business efficiency",
  "Creating sustainable systems for long-term growth"
];

const STATS = [
  [
    10,
    "₦",
    "M",
    "Business grants fund",
    "Business grants fund dedicated to supporting selected pitch winners."
  ],
  [
    28,
    "",
    "",
    "Businesses",
    "Entrepreneurs given a platform to pitch their businesses."
  ],
  [
    5,
    "",
    "",
    "Pitching sessions",
    "Structured opportunities for business presentations."
  ],
  [
    9,
    "",
    "",
    "Business grants winners",
    "Businesses that won the grants and were funded after the pitch competitions."
  ],
  [
    1,
    "",
    "",
    "Major technology launch",
    "Official unveiling of STARPLUX."
  ],
  [
    1,
    "",
    "",
    "Foundation unveiling",
    "Introduction of PAL-J PRESS FOUNDATION."
  ],
  [
    1,
    "",
    "",
    "Business ecosystem",
    "A growing community of entrepreneurs and business owners connected through a shared vision."
  ]
];

const GAL = [
  [
    "Speakers and Keynote Sessions",
    "Speakers and Keynote Sessions",
    "",
    "masterclass-session.jpg"
  ],
  [
    "Speakers and Keynote Sessions",
    "Speakers and Keynote Sessions",
    "",
    "speaker-on-stage.jpg"
  ],
  [
    "Conference Moments",
    "Conference Moments",
    "",
    "arrival.jpg"
  ],
  [
    "Networking and Connections",
    "Networking and Connections",
    "",
    "networking.jpg"
  ],
  [
    "Conference Moments",
    "Conference Moments",
    "",
    "crew.jpg"
  ],
  [
    "GMC Business Community",
    "GMC Business Community",
    "",
    "guests.jpg"
  ]
];

const COL = [
  "#0B7A3E,#2fbf6f",
  "#b3202a,#ff6a6a",
  "#0e5a31,#34a36b",
  "#8c1b22,#e0525b",
  "#17653a,#5fd08f",
  "#0C2417,#2f7a52"
];

const FIL = [
  [
    "all",
    "All"
  ],
  ...[...new Set(
    GAL.map(g => g[1])
  )].map(
    c => 
      [
        c,
        c
      ]
  )
];

const src = f => "/gallery/" + f;

const logo = f => "/logos/" + f;

const vid = f => "/videos/" + f;

const VIDS = Array.from(
  {
    length: 2
  },
  (_, i = 1) => 
    [
      `Event video ${i + 1}`,
      `highlight-${i + 1}.mp4`,
      `highlight-${i + 1}.png`
    ]
);

const FILES = GAL.map(g => g[3]);

const P = (f, alt, cls, k) => 
  h(
    "img",
    {
      key: k,
      className: "pic " + (cls || ""),
      src: src(f),
      alt,
      loading: "lazy"
    }
  );

const bg = (i, f, ok) => 
  ({
    background: (ok ? `url("${src(f)}") center 20%/cover no-repeat,` : "") + `linear-gradient(135deg,${COL[i % 6].split(",")[0]},${COL[i % 6].split(",")[1]})`
  });

function useReveal() {
  const r = useRef();
  useEffect(
    () => {
      const o = new IntersectionObserver(
        e => 
          e.forEach(
            x => {
              if (x.isIntersecting) {
                x.target.classList.add("in");
                o.unobserve(x.target)
              }
            }
          ),
        {
          threshold: .12
        }
      );
      r.current && r.current.querySelectorAll(".rv").forEach(n => o.observe(n));
      return () => o.disconnect()
    },
    []
  );
  return r
}

function Count({ to, pre, suf }) {
  const [v, setV] = useState(0),
    ref = useRef();
  useEffect(
    () => {
      let raf,
        done = false;
      const run = () => {
        const t0 = performance.now(),
          d = 1600;
        const f = t => {
          const p = Math.min(
            1,
            (t - t0) / d
          );
          setV(
            Math.round(
              to * (1 - Math.pow(
                1 - p,
                3
              ))
            )
          );
          if (p < 1) 
            raf = requestAnimationFrame(f)
        };
        raf = requestAnimationFrame(f)
      };
      const o = new IntersectionObserver(
        e => {
          if (e[0].isIntersecting && !done) {
            done = true;
            run()
          }
        },
        {
          threshold: .5
        }
      );
      o.observe(ref.current);
      return () => {
        o.disconnect();
        cancelAnimationFrame(raf)
      }
    },
    [to]
  );
  return h(
    "b",
    { ref },
    pre,
    v,
    suf
  )
}

function Nav() {
  const [on, setOn] = useState(false),
    [open, setOpen] = useState(false);
  useEffect(
    () => {
      const s = () => setOn(scrollY > 60);
      s();
      addEventListener(
        "scroll",
        s,
        {
          passive: true
        }
      );
      return () => 
        removeEventListener(
          "scroll",
          s
        )
    },
    []
  );
  return h(
    "nav",
    {
      className: on ? "on" : ""
    },
    h(
      "a",
      {
        className: "brand",
        href: "#top",
        "aria-label": "GMC 2026 home"
      },
      h(
        "img",
        {
          src: logo("gmc.png"),
          alt: "GMC logo"
        }
      ),
      h(
        "b",
        null,
        "GMC 2026"
      )
    ),
    h(
      "button",
      {
        className: "burger",
        "aria-label": "Menu",
        "aria-expanded": open,
        onClick: () => setOpen(!open)
      },
      open ? "✕" : "☰"
    ),
    h(
      "div",
      {
        className: "links" + (open ? " open" : "")
      },
      NAV.map(
        ([id, t]) => 
          h(
            "a",
            {
              key: id,
              href: "#" + id,
              onClick: () => setOpen(false)
            },
            t
          )
      )
    )
  )
}

function Hero() {
  const ref = useRef();
  const [k, setK] = useState(0);
  useEffect(
    () => {
      const t = setInterval(
        () => setK(x => (x + 1) % FILES.length),
        3500
      );
      return () => clearInterval(t)
    },
    []
  );
  const mv = e => {
    const r = ref.current.getBoundingClientRect(),
      x = (e.clientX - r.left) / r.width - .5,
      y = (e.clientY - r.top) / r.height - .5;
    ref.current.querySelector(".orb").style.transform = `translate(${x * -40}px,${y * -40}px)`;
    ref.current.querySelectorAll("h1 span").forEach(
      (s, i) => s.style.transform = `translateX(${x * (i + 1) * 14}px)`
    )
  };
  return h(
    "header",
    {
      className: "hero",
      ref,
      onPointerMove: mv,
      style: {
        backgroundImage: `linear-gradient(rgba(11,122,62,.88),rgba(11,122,62,.88)),url("${src("arrival.jpg")}")`
      }
    },
    h(
      "div",
      {
        className: "orb",
        "aria-hidden": true
      }
    ),
    h(
      "img",
      {
        className: "hp",
        key: k,
        src: src(FILES[k]),
        alt: "Moments from GMC 2026"
      }
    ),
    h(
      "div",
      {
        className: "wrap"
      },
      h(
        "div",
        {
          className: "badge"
        },
        h("i"),
        "God & Money Conference 2026 | 4th Edition"
      ),
      h(
        "h1",
        null,
        h(
          "span",
          null,
          "Made in Aba."
        ),
        h(
          "span",
          {
            className: "y"
          },
          "Built for"
        ),
        h(
          "span",
          null,
          "the world."
        )
      ),
      h(
        "p",
        {
          className: "sub"
        },
        "Where Faith Meets Enterprise. Where Ideas Meet Opportunity. Where Businesses Become Legacies."
      ),
      h(
        "div",
        {
          className: "hm"
        },
        h(
          "img",
          {
            className: "pic hmi",
            key: k,
            src: src(FILES[k]),
            alt: "Moments from GMC 2026",
            onClick: () => setK((k + 1) % FILES.length)
          }
        ),
        h(
          "div",
          {
            className: "hmt"
          },
          FILES.map(
            (f, i) => 
              h(
                "button",
                {
                  key: f,
                  className: "hmb" + (i === k ? " on" : ""),
                  "aria-label": "Show photo " + (i + 1),
                  onClick: () => setK(i)
                },
                h(
                  "img",
                  {
                    src: src(f),
                    alt: ""
                  }
                )
              )
          )
        )
      ),
      h(
        "p",
        {
          className: "hp2"
        },
        "Africa doesn’t lack ideas. It doesn’t lack ambition. What it needs is the right environment, the right connections, the right knowledge and the right opportunities to turn potential into prosperity."
      ),
      h(
        "p",
        {
          className: "hp2"
        },
        "The God & Money Conference is a platform bringing entrepreneurs, business leaders, innovators, investors and change-makers together to challenge limitations, unlock opportunities and build businesses with lasting impact."
      ),
      h(
        "p",
        {
          className: "hp2",
          style: {
            fontWeight: 800
          }
        },
        "One conference. Bold ideas. Bigger possibilities."
      ),
      h(
        "div",
        {
          className: "chips"
        },
        [
          "23 November 2026",
          "11:00 AM",
          "GIA Event Centre, Aba"
        ].map(
          t => 
            h(
              "span",
              {
                className: "chip",
                key: t
              },
              t
            )
        )
      ),
      h(
        "a",
        {
          className: "btn",
          href: "#about"
        },
        "Explore GMC"
      ),
      " ",
      h(
        "a",
        {
          className: "btn ghost",
          href: "#videos"
        },
        "Watch event highlights"
      )
    )
  )
}

function Pillars() {
  const [o, setO] = useState(0);
  return h(
    "div",
    {
      className: "grid pill"
    },
    PILLARS.map(
      ([t, d], i) => 
        h(
          "button",
          {
            key: t,
            className: "card",
            "aria-expanded": o === i,
            onClick: () => setO(o === i ? -1 : i)
          },
          h(
            "span",
            {
              className: "pm"
            },
            o === i ? "−" : "+"
          ),
          h(
            "h3",
            null,
            t
          ),
          h(
            "p",
            null,
            d
          )
        )
    )
  )
}

function Highlights() {
  const [i, setI] = useState(0),
    x = HI[i];
  return h(
    "div",
    null,
    h(
      "div",
      {
        className: "tabs",
        role: "tablist"
      },
      HI.map(
        (t, k) => 
          h(
            "button",
            {
              key: k,
              role: "tab",
              className: "tab",
              "aria-selected": i === k,
              onClick: () => setI(k)
            },
            t[1]
          )
      )
    ),
    h(
      "div",
      {
        className: "panel",
        key: i,
        role: "tabpanel"
      },
      h(
        "div",
        {
          className: "ic"
        },
        x[0]
      ),
      h(
        "div",
        null,
        h(
          "h3",
          {
            style: {
              fontSize: "1.8rem",
              marginBottom: ".5rem"
            }
          },
          x[1]
        ),
        h(
          "p",
          null,
          x[2]
        )
      )
    )
  )
}

function Master() {
  const [s, setS] = useState([]);
  const tg = i => 
    setS(
      s.includes(i)
      ? s.filter(k => k !== i)
      : [
        ...s,
        i
      ]
    );
  return h(
    "div",
    null,
    h(
      "p",
      {
        style: {
          fontWeight: 600
        }
      },
      "Tick each area as you explore it: ",
      s.length,
      "/",
      TOPICS.length
    ),
    h(
      "div",
      {
        className: "bar"
      },
      h(
        "i",
        {
          style: {
            width: s.length / TOPICS.length * 100 + "%"
          }
        }
      )
    ),
    TOPICS.map(
      (t, i) => 
        h(
          "button",
          {
            key: t,
            className: "topic",
            "aria-pressed": s.includes(i),
            onClick: () => tg(i)
          },
          h(
            "span",
            {
              className: "box"
            },
            s.includes(i) ? "✓" : ""
          ),
          t
        )
    )
  )
}

function Videos() {
  const [i, setI] = useState(0),
    [go, setGo] = useState(false),
    v = VIDS[i],
    n = VIDS.length;
  const pick = k => {
    setI(k);
    setGo(true)
  };
  return h(
    "div",
    null,
    h(
      "div",
      {
        className: "vp"
      },
      h(
        "video",
        {
          key: i,
          controls: true,
          playsInline: true,
          preload: "metadata",
          poster: vid(v[2]),
          autoPlay: go,
          src: vid(v[1])
        }
      )
    ),
    h(
      "div",
      {
        className: "vbar"
      },
      h(
        "strong",
        null,
        v[0]
      ),
      h(
        "span",
        null,
        (i + 1) + " / " + n
      ),
      h(
        "div",
        null,
        h(
          "button",
          {
            className: "tab",
            onClick: () => pick((i + n - 1) % n),
            "aria-label": "Previous video"
          },
          "←"
        ),
        h(
          "button",
          {
            className: "tab",
            onClick: () => pick((i + 1) % n),
            "aria-label": "Next video"
          },
          "→"
        )
      )
    ),
    h(
      "div",
      {
        className: "vt"
      },
      VIDS.map(
        (x, k) => 
          h(
            "button",
            {
              key: k,
              className: "vth" + (k === i ? " on" : ""),
              style: {
                backgroundImage: `url("${vid(x[2])}")`
              },
              onClick: () => pick(k),
              "aria-label": "Play " + x[0]
            },
            h(
              "i",
              null,
              "▶"
            ),
            h(
              "span",
              null,
              x[0]
            )
          )
      )
    )
  )
}

function Gallery() {
  const [f, setF] = useState("all"),
    [sel, setSel] = useState(null),
    [have, setHave] = useState({});
  useEffect(
    () => {
      GAL.forEach(
        g => {
          const im = new Image();
          im.onload = () => 
            setHave(
              x => 
                ({
                  ...x,
                  [g[3]]: 1
                })
            );
          im.src = src(g[3])
        }
      )
    },
    []
  );
  const items = GAL.map(
    (g, i) => 
      ({
        g,
        i
      })
  ).filter(
    ({ g }) => f === "all" || g[1] === f
  );
  const go = useCallback(
    d => setSel(s => s === null ? s : (s + d + items.length) % items.length),
    [items.length]
  );
  useEffect(
    () => {
      if (sel === null) 
        return;
      const k = e => {
        if (e.key === "Escape") 
          setSel(null);
        if (e.key === "ArrowRight") 
          go(1);
        if (e.key === "ArrowLeft") 
          go(-1)
      };
      addEventListener(
        "keydown",
        k
      );
      return () => 
        removeEventListener(
          "keydown",
          k
        )
    },
    [
      sel,
      go
    ]
  );
  const cur = sel !== null && items[sel];
  return h(
    "div",
    null,
    h(
      "div",
      {
        className: "tabs"
      },
      FIL.map(
        ([k, l]) => 
          h(
            "button",
            {
              key: k,
              className: "tab",
              "aria-selected": f === k,
              onClick: () => {
                setF(k);
                setSel(null)
              }
            },
            l
          )
      )
    ),
    h(
      "div",
      {
        className: "gal"
      },
      items.map(
        ({ g, i }, n) => 
          h(
            "button",
            {
              key: g[3],
              className: "tile " + g[2] + (have[g[3]] ? "" : " ph"),
              style: bg(
                i,
                g[3],
                have[g[3]]
              ),
              "data-g": String(i + 1).padStart(
                2,
                "0"
              ),
              onClick: () => setSel(n)
            },
            h(
              "span",
              null,
              g[0]
            )
          )
      )
    ),
    h(
      "p",
      {
        className: "note",
        style: {
          marginTop: "1rem"
        }
      },
      "Photos from GMC 2026."
    ),
    cur &&
      h(
            "div",
            {
              className: "lb",
              role: "dialog",
              "aria-modal": true,
              onClick: e => e.target === e.currentTarget && setSel(null)
            },
            h(
              "div",
              {
                className: "lbi"
              },
              h(
                "div",
                {
                  className: "big" + (have[cur.g[3]] ? "" : " ph"),
                  style: bg(
                    cur.i,
                    cur.g[3],
                    have[cur.g[3]]
                  ),
                  "data-g": String(cur.i + 1).padStart(
                    2,
                    "0"
                  )
                },
                h(
                  "div",
                  null,
                  cur.g[0],
                  h(
                    "small",
                    null,
                    "GMC 2026 · " + (sel + 1) + " of " + items.length
                  )
                )
              ),
              h(
                "div",
                {
                  className: "ctl"
                },
                h(
                  "button",
                  {
                    onClick: () => go(-1),
                    "aria-label": "Previous"
                  },
                  "←"
                ),
                h(
                  "button",
                  {
                    onClick: () => setSel(null)
                  },
                  "Close"
                ),
                h(
                  "button",
                  {
                    onClick: () => go(1),
                    "aria-label": "Next"
                  },
                  "→"
                )
              )
            )
          )
  )
}

function Join() {
  const [e, setE] = useState(""),
    [ok, setOk] = useState(false);
  return ok
  ? h(
    "p",
    {
      style: {
        fontWeight: 800,
        fontSize: "1.4rem",
        margin: "1.5rem 0"
      }
    },
    "Welcome to the movement. We’ll be in touch at " + e + "."
  )
  : h(
    "form",
    {
      onSubmit: x => {
        x.preventDefault();
        if (/\S+@\S+\.\S+/.test(e)) 
          setOk(true)
      }
    },
    h(
      "input",
      {
        type: "email",
        required: true,
        placeholder: "Your email address",
        "aria-label": "Email",
        value: e,
        onChange: x => setE(x.target.value)
      }
    ),
    h(
      "button",
      {
        className: "btn",
        type: "submit"
      },
      "Join the GMC business community"
    )
  )
}

function App() {
  const ref = useReveal();
  const [dark, setDark] = useState(() => matchMedia("(prefers-color-scheme: dark)").matches);
  useEffect(
    () => {
      document.documentElement.dataset.theme = dark ? "dark" : "light"
    },
    [dark]
  );
  const S = (id, cls, c, st) => 
    h(
      "section",
      {
        id,
        className: cls,
        style: st
      },
      h(
        "div",
        {
          className: "wrap"
        },
        c
      )
    );
  const R = (t, c) => 
    h(
      t,
      {
        className: "rv"
      },
      c
    );
  return h(
    "div",
    { ref },
    h(Nav),
    h(Hero),
    h(
      "div",
      {
        className: "strip",
        "aria-hidden": true
      },
      h(
        "div",
        null,
        [
          0,
          1
        ].map(
          k => 
            [
              "₦10 million business grant fund",
              "Business pitching",
              "Networking",
              "Exhibitions",
              "STARPLUX launch"
            ].map(
              t => 
                h(
                  "span",
                  {
                    key: k + t
                  },
                  t + " ✦"
                )
            )
        )
      )
    ),
    S(
      "about",
      "",
      h(
        "div",
        {
          className: "grid two"
        },
        h(
          "div",
          {
            className: "rv"
          },
          h(
            "h2",
            null,
            "More than a conference. A catalyst for business transformation."
          ),
          h(
            "p",
            {
              style: {
                marginTop: "1.2rem"
              }
            },
            "What happens when faith meets business ambition? When ideas meet the right opportunities? When entrepreneurs stop thinking small and start building for the world?"
          ),
          h(
            "p",
            {
              style: {
                fontWeight: 800,
                fontSize: "1.25rem"
              }
            },
            "You get the God & Money Conference."
          ),
          h(
            "div",
            {
              className: "collage"
            },
            P(
              "crew.jpg",
              "Attendees at GMC 2026",
              "a"
            ),
            P(
              "networking.jpg",
              "Guests at GMC 2026",
              "b"
            )
          )
        ),
        h(
          "div",
          {
            className: "rv"
          },
          h(
            "p",
            null,
            "The God & Money Conference (GMC) is a private-sector-led business and entrepreneurship initiative designed to inspire, equip, connect and empower business owners, aspiring entrepreneurs and innovators."
          ),
          h(
            "p",
            null,
            "Now in its fourth edition, GMC has continued to create a platform for conversations that matter, practical business knowledge, strategic networking and opportunities that can move businesses forward."
          ),
          h(
            "p",
            null,
            "We believe that success should be intentional. Businesses should be structured. Ideas should be nurtured. And opportunities should be created, not merely awaited."
          ),
          h(
            "p",
            null,
            "From thought-provoking conversations to business pitching, exhibitions, product launches and business development opportunities, GMC brings together the people, ideas and resources shaping the future of enterprise."
          ),
          h(
            "p",
            null,
            "Our belief is simple:"
          ),
          h(
            "p",
            {
              style: {
                fontFamily: "var(--hd)",
                fontSize: "1.6rem",
                fontWeight: 800
              }
            },
            "The future belongs to those who build."
          )
        )
      )
    ),
    S(
      "vision",
      "",
      h(
        "div",
        null,
        R(
          "h2",
          "We are not just building businesses. We are building the future."
        ),
        h(
          "div",
          {
            className: "rv",
            style: {
              margin: "1.2rem 0 2rem"
            }
          },
          h(
            "p",
            null,
            "Africa’s next global success stories will not happen by accident."
          ),
          h(
            "p",
            null,
            "They will be built by entrepreneurs who dare to think differently, businesses that embrace innovation, leaders who understand value creation and communities that create room for growth."
          ),
          h(
            "p",
            null,
            "The God & Money Conference exists to contribute to that future."
          ),
          h(
            "p",
            null,
            "Our vision is to build a thriving entrepreneurial ecosystem where businesses can access knowledge, relationships, technology and opportunities that accelerate their growth."
          )
        ),
        h(
          "h3",
          {
            className: "rv",
            style: {
              margin: "0 0 1rem"
            }
          },
          "What we stand for"
        ),
        h(Pillars),
        h(
          "p",
          {
            className: "rv",
            style: {
              marginTop: "1.6rem",
              fontWeight: 600
            }
          },
          "Our ambition is to see businesses born in Africa compete confidently on the global stage."
        )
      )
    ),
    h(
      "div",
      {
        className: "film",
        "aria-label": "Photos from GMC 2026"
      },
      h(
        "div",
        {
          className: "ft"
        },
        [
          0,
          1
        ].map(
          j => 
            FILES.map(
              f => 
                P(
                  f,
                  "Moment from GMC 2026",
                  "",
                  j + f
                )
            )
        )
      )
    ),
    S(
      "highlights",
      "",
      h(
        "div",
        null,
        R(
          "h2",
          "One platform. Multiple opportunities."
        ),
        h(
          "p",
          {
            className: "rv",
            style: {
              margin: "1rem 0 1.5rem"
            }
          },
          "GMC 2026 brought together business owners, entrepreneurs, industry leaders and innovators for a day of ideas, connections and business opportunities."
        ),
        h(Highlights)
      )
    ),
    S(
      "masterclass",
      "blue",
      h(
        "div",
        {
          className: "grid two"
        },
        h(
          "div",
          {
            className: "rv"
          },
          h(
            "h2",
            null,
            "Before you build big, build smart."
          ),
          h(
            "p",
            {
              style: {
                marginTop: "1.2rem",
                fontWeight: 800
              }
            },
            "The GMC Business Masterclass 2026"
          ),
          h(
            "p",
            {
              style: {
                fontWeight: 600
              }
            },
            "Theme: Building Businesses That Scale, Attract Funding, and Last."
          ),
          h(
            "p",
            null,
            "Ambition may start a business, but structure, strategy and execution determine how far it goes."
          ),
          h(
            "p",
            null,
            "The GMC Business Masterclass was designed to challenge entrepreneurs to rethink how they build, manage and position their businesses for sustainable growth."
          ),
          h(
            "p",
            null,
            "This practical learning experience explored the foundations of building businesses that are not only profitable but structured, competitive and investment-ready."
          ),
          h(
            "h3",
            {
              style: {
                marginTop: "1.4rem"
              }
            },
            "Masterclass facilitators"
          ),
          h(
            "div",
            {
              className: "lead",
              style: {
                gridTemplateColumns: "1fr"
              }
            },
            [
              [
                "John Daniel",
                "CEO, PAL-J PRESS Africa",
                "masterclass-session.jpg"
              ],
              [
                "Promise Nchege",
                "Founder, Smartscale",
                "speaker-on-stage.jpg"
              ]
            ].map(
              ([n, r, f]) => 
                h(
                  "div",
                  {
                    className: "fac",
                    key: n
                  },
                  P(
                    f,
                    n,
                    "fimg"
                  ),
                  h(
                    "div",
                    null,
                    h(
                      "h3",
                      null,
                      n
                    ),
                    r
                  )
                )
            )
          ),
          h(
            "p",
            {
              style: {
                fontWeight: 600
              }
            },
            "21 November 2026 | GIA EVENT CENTRE, ABA"
          )
        ),
        h(
          "div",
          {
            className: "rv",
            style: {
              background: "var(--bg)",
              color: "var(--ink)",
              borderRadius: 24,
              padding: "clamp(18px,3vw,32px)"
            }
          },
          P(
            "masterclass-session.jpg",
            "Speaker addressing an audience",
            "mimg"
          ),
          h(
            "h3",
            {
              style: {
                marginBottom: ".6rem"
              }
            },
            "What participants explored"
          ),
          h(Master),
          h(
            "p",
            {
              style: {
                marginTop: "1.2rem",
                marginBottom: 0
              }
            },
            "The goal was not simply to inspire entrepreneurs to start businesses, but to equip them with the thinking and practical knowledge to build businesses that last."
          )
        )
      )
    ),
    S(
      "impact",
      "",
      h(
        "div",
        null,
        R(
          "h2",
          "When businesses grow, communities move forward."
        ),
        h(
          "div",
          {
            className: "rv",
            style: {
              marginTop: "1rem"
            }
          },
          h(
            "p",
            null,
            "The true value of a business conference should not be measured by the number of people who attended. It should be measured by the opportunities created, the relationships established, the ideas activated and the businesses strengthened."
          ),
          h(
            "p",
            null,
            "GMC 2026 was designed around that philosophy."
          ),
          h(
            "p",
            null,
            "From business pitching and grant opportunities to technology innovation, knowledge sharing and the unveiling of a foundation, the conference brought together different dimensions of enterprise and social impact."
          )
        ),
        h(
          "h3",
          {
            className: "rv",
            style: {
              marginTop: "1.6rem"
            }
          },
          "The GMC 2026 impact story"
        ),
        h(
          "div",
          {
            className: "grid stats"
          },
          STATS.map(
            ([n, p, s, l, d]) => 
              h(
                "div",
                {
                  className: "stat",
                  key: l
                },
                h(
                  Count,
                  {
                    to: n,
                    pre: p,
                    suf: s
                  }
                ),
                h(
                  "span",
                  null,
                  l
                ),
                h(
                  "small",
                  null,
                  d
                )
              )
          )
        ),
        h(
          "div",
          {
            className: "trio"
          },
          P(
            "guests.jpg",
            "Guests at GMC 2026"
          ),
          P(
            "speaker-on-stage.jpg",
            "Speaker on stage at GMC 2026"
          ),
          P(
            "arrival.jpg",
            "Guests arriving at GMC 2026"
          )
        ),
        h(
          "div",
          {
            className: "rv",
            style: {
              marginTop: "2rem"
            }
          },
          h(
            "p",
            null,
            "But these numbers tell only part of the story."
          ),
          h(
            "p",
            null,
            "The bigger impact lies in the businesses that will grow, the partnerships that will emerge, the ideas that will become reality and the opportunities that will inspire the next generation of entrepreneurs."
          ),
          h(
            "p",
            {
              style: {
                fontWeight: 800
              }
            },
            "We are building more than a conference. We are building a culture of enterprise, innovation and impact."
          )
        )
      )
    ),
    S(
      "gallery",
      "",
      h(
        "div",
        null,
        R(
          "h2",
          "Relive the moments. Revisit the impact."
        ),
        h(
          "div",
          {
            className: "rv",
            style: {
              marginTop: "1rem"
            }
          },
          h(
            "p",
            null,
            "Every great movement has moments worth remembering."
          ),
          h(
            "p",
            null,
            "From powerful conversations and business pitches to meaningful connections, product unveilings and celebrations of entrepreneurship, GMC 2026 brought together moments that deserve to be remembered."
          ),
          h(
            "p",
            null,
            "Explore the moments that made the fourth edition memorable."
          )
        ),
        h(
          "h3",
          {
            style: {
              marginTop: "1rem"
            }
          },
          "Explore the GMC 2026 experience"
        ),
        h(Gallery),
        h(
          "p",
          {
            style: {
              marginTop: "1.2rem",
              fontWeight: 800
            }
          },
          "The conference may be over, but the vision continues."
        )
      )
    ),
    S(
      "videos",
      "",
      h(
        "div",
        null,
        R(
          "h2",
          "Watch event highlights"
        ),
        h(
          "div",
          {
            style: {
              height: 24
            }
          }
        ),
        h(Videos)
      )
    ),
    S(
      "partners",
      "",
      h(
        "div",
        null,
        R(
          "h2",
          "Powered by vision. Driven by impact."
        ),
        h(
          "p",
          {
            className: "rv",
            style: {
              marginTop: "1rem"
            }
          },
          "The God & Money Conference is a private-sector-led initiative powered by organisations committed to enterprise development, innovation and economic transformation."
        ),
        h(
          "div",
          {
            className: "grid org"
          },
          [
            [
              "PAL-J PRESS Africa Ltd",
              "An enterprise committed to excellence, innovation and creating value through business.",
              "palj.png",
              "center 94%",
              "auto 96px"
            ],
            [
              "STARPLUX Inc.",
              "A technology company building solutions that empower businesses to operate smarter, gain better control and grow with confidence.",
              "starplux.png",
              "center 94%",
              "82%"
            ],
            [
              "Smartscale",
              "Smartscale is a technology, business consulting and digital solutions company committed to helping individuals and businesses move beyond average through technology, innovation and strategic business development. As the digital platform hosting GMC, Smartscale supports the conference’s broader vision of empowering businesses through technology and capacity development.",
              "smartscale.png",
              "center 96%",
              "85%"
            ]
          ].map(
            ([t, d, f, ps, sz]) => 
              h(
                "div",
                {
                  className: "card",
                  key: t,
                  tabIndex: 0,
                  style: {
                    "--logo": `url("${logo(f)}")`,
                    "--pos": ps,
                    "--sz": sz
                  }
                },
                h(
                  "h3",
                  null,
                  t
                ),
                h(
                  "p",
                  {
                    style: {
                      marginTop: ".6rem"
                    }
                  },
                  d
                )
              )
          )
        ),
        h(
          "h3",
          {
            className: "rv",
            style: {
              margin: "2.4rem 0 1rem"
            }
          },
          "Our stakeholders"
        ),
        h(
          "div",
          {
            className: "lw rv"
          },
          [
            [
              "palj.png",
              "PAL-J PRESS Africa",
              ""
            ],
            [
              "starplux.png",
              "STARPLUX",
              ""
            ],
            [
              "smartscale.png",
              "Smartscale",
              ""
            ],
            [
              "royalty.png",
              "Royalty Assembly International",
              ""
            ],
            [
              "ighub.png",
              "ighub",
              ""
            ]
          ].map(
            ([f, a, k]) => 
              h(
                "div",
                {
                  className: "lt " + k,
                  key: f
                },
                h(
                  "img",
                  {
                    src: logo(f),
                    alt: a,
                    loading: "lazy"
                  }
                )
              )
          )
        ),
        h(
          "p",
          {
            className: "rv",
            style: {
              marginTop: "1.6rem",
              fontWeight: 600
            }
          },
          "Together, we believe in building businesses, creating opportunities and shaping a stronger entrepreneurial future."
        )
      )
    ),
    S(
      "join",
      "blue cta",
      h(
        "div",
        {
          className: "rv"
        },
        h(
          "h2",
          null,
          "The next chapter of African enterprise starts with us."
        ),
        h(
          "p",
          {
            style: {
              marginTop: "1.2rem"
            }
          },
          "We believe the next generation of successful African businesses will be built by people who are willing to think differently, act strategically and create opportunities for others."
        ),
        h(
          "p",
          null,
          "Whether you are an entrepreneur, business leader, innovator, professional or organisation passionate about enterprise development, there is a place for you in this vision."
        ),
        h(
          "p",
          {
            style: {
              fontWeight: 800
            }
          },
          "Be part of the conversation. Be part of the community. Be part of the movement."
        ),
        h(Join),
        h(
          "a",
          {
            className: "btn ghost",
            href: "#top"
          },
          "Partner with GMC"
        )
      ),
      {
        backgroundImage: `linear-gradient(rgba(11,122,62,.9),rgba(11,122,62,.9)),url("${src("crew.jpg")}")`
      }
    ),
    h(
      "footer",
      null,
      h(
        "span",
        null,
        "God & Money Conference"
      ),
      h(
        "span",
        null,
        "Made in Aba. Built for the world."
      )
    ),
    h(
      "button",
      {
        className: "th",
        onClick: () => setDark(!dark),
        "aria-label": "Toggle theme"
      },
      dark ? "☀" : "☾"
    )
  )
}

export default App;
