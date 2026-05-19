"use client";

import { Section } from "@/components/Section";
import { Eyebrow } from "@/components/Eyebrow";

type RefEntry = {
  key: string;
  author: React.ReactNode;
  year: string;
  body: React.ReactNode;
  url: string;
  seed?: boolean;
};

const ENTRIES: RefEntry[] = [
  {
    key: "sutherland-1963",
    author: "Sutherland, I. E.",
    year: "1963",
    body: (
      <>
        <em>Sketchpad: A Man-Machine Graphical Communication System.</em> MIT
        PhD thesis.
      </>
    ),
    url: "https://dspace.mit.edu/entities/publication/b5e8025c-c8b2-4843-84e0-76db824e07e6",
  },
  {
    key: "engelbart-1962",
    author: "Engelbart, D. C.",
    year: "1962",
    body: (
      <>
        <em>Augmenting Human Intellect: A Conceptual Framework.</em> SRI
        Summary Report.
      </>
    ),
    url: "https://www.dougengelbart.org/content/view/138/",
  },
  {
    key: "engelbart-english-1968",
    author: "Engelbart, D. C., & English, W. K.",
    year: "1968",
    body: (
      <>
        A research center for augmenting human intellect (the &ldquo;Mother of
        All Demos&rdquo;).
      </>
    ),
    url: "https://www.dougengelbart.org/content/view/374/",
  },
  {
    key: "shneiderman-1983",
    author: "Shneiderman, B.",
    year: "1983",
    body: (
      <>
        Direct manipulation: A step beyond programming languages. <em>Computer</em>,
        16(8), 57&ndash;69.
      </>
    ),
    url: "https://ieeexplore.ieee.org/document/1654471",
  },
  {
    key: "hutchins-hollan-norman-1985",
    author: "Hutchins, E. L., Hollan, J. D., & Norman, D. A.",
    year: "1985",
    body: (
      <>
        Direct manipulation interfaces. <em>Human&ndash;Computer Interaction</em>,
        1(4), 311&ndash;338.
      </>
    ),
    url: "https://www.tandfonline.com/doi/abs/10.1207/s15327051hci0104_2",
  },
  {
    key: "weiser-1991",
    author: "Weiser, M.",
    year: "1991",
    body: (
      <>
        The computer for the 21st century. <em>Scientific American</em>, 265(3),
        94&ndash;104.
      </>
    ),
    url: "https://www.scientificamerican.com/article/the-computer-for-the-21st-century/",
  },
  {
    key: "bentley-1992",
    author:
      "Bentley, R., Hughes, J. A., Randall, D., Rodden, T., Sawyer, P., Shapiro, D., & Sommerville, I.",
    year: "1992",
    body: (
      <>
        Ethnographically-informed systems design for air traffic control.{" "}
        <em>CSCW &rsquo;92</em>.
      </>
    ),
    url: "https://dl.acm.org/doi/10.1145/143457.143470",
  },
  {
    key: "hutchins-1995",
    author: "Hutchins, E.",
    year: "1995",
    body: (
      <>
        <em>Cognition in the Wild.</em> MIT Press.
      </>
    ),
    url: "https://mitpress.mit.edu/9780262581462/cognition-in-the-wild/",
  },
  {
    key: "rasmussen-1983",
    author: "Rasmussen, J.",
    year: "1983",
    body: (
      <>
        Skills, rules, and knowledge; signals, signs, and symbols, and other
        distinctions in human performance models.{" "}
        <em>IEEE Transactions on Systems, Man, and Cybernetics</em>, SMC-13(3),
        257&ndash;266.
      </>
    ),
    url: "https://ieeexplore.ieee.org/document/6313160",
  },
  {
    key: "vicente-1999",
    author: "Vicente, K. J.",
    year: "1999",
    body: (
      <>
        <em>
          Cognitive Work Analysis: Toward Safe, Productive, and Healthy
          Computer-Based Work.
        </em>{" "}
        Lawrence Erlbaum Associates.
      </>
    ),
    url: "https://www.routledge.com/Cognitive-Work-Analysis-Toward-Safe-Productive-and-Healthy-Computer-Based-Work/Vicente/p/book/9780805823974",
  },
  {
    key: "nardi-1993",
    author: "Nardi, B. A.",
    year: "1993",
    body: (
      <>
        <em>
          A Small Matter of Programming: Perspectives on End User Computing.
        </em>{" "}
        MIT Press.
      </>
    ),
    url: "https://mitpress.mit.edu/9780262140539/a-small-matter-of-programming/",
  },
  {
    key: "victor-2006",
    author: "Victor, B.",
    year: "2006",
    body: (
      <>
        <em>Magic Ink: Information Software and the Graphical Interface.</em>
      </>
    ),
    url: "https://worrydream.com/MagicInk/",
  },
  {
    key: "baranes-marchant-2026",
    author: "Baranes, A., & Marchant, R.",
    year: "2026",
    body: (
      <>
        Shaping the future of AI interaction by reimagining the mouse pointer.{" "}
        <em>Google DeepMind blog</em>, 12 May 2026.
      </>
    ),
    url: "https://deepmind.google/blog/ai-pointer/",
  },
  {
    key: "clicky-2026",
    author: "Clicky",
    year: "2026",
    body: <>AI cursor companion for macOS, by Farza.</>,
    url: "https://www.clicky.so/",
  },
  {
    key: "flath-2026",
    author: "Flath, I.",
    year: "2026",
    body: <>How Clicky&rsquo;s AI Interface Works.</>,
    url: "https://isaacflath.com/writing/how-clicky-works",
  },
  {
    key: "saleh-2026",
    author: "Saleh",
    year: "2026",
    body: (
      <>
        <em>The Receding User: Designing for Absence.</em> Interface Studies,
        YouTube. The source essay this site synthesizes; watch it in full.
      </>
    ),
    url: "https://youtu.be/C0aCBq8SlYI",
    seed: true,
  },
];

export function References() {
  return (
    <Section id="references" tone="paper">
      <Eyebrow>09 &middot; References</Eyebrow>
      <h2
        style={{
          fontFamily: "var(--font-serif)",
          fontStyle: "italic",
          fontWeight: 500,
          fontSize: "var(--text-3xl)",
          lineHeight: 1.1,
          letterSpacing: "-0.01em",
          margin: "1rem 0 var(--space-block) 0",
        }}
      >
        Sources.
      </h2>

      <p
        style={{
          fontFamily: "var(--font-serif)",
          fontSize: "var(--text-base)",
          lineHeight: 1.7,
          maxWidth: "60ch",
          margin: "0 0 var(--space-block) 0",
          color: "var(--color-ink)",
        }}
      >
        Every citation in this essay, with a link. We owe the reader at least
        this much.
      </p>

      <ol
        style={{
          listStyle: "none",
          padding: 0,
          margin: 0,
        }}
      >
        {ENTRIES.map((entry, idx) => (
          <Entry
            key={entry.key}
            entry={entry}
            isFirst={idx === 0}
          />
        ))}
      </ol>
    </Section>
  );
}

function Entry({ entry, isFirst }: { entry: RefEntry; isFirst: boolean }) {
  const topBorder = entry.seed
    ? "2px solid var(--color-signal)"
    : isFirst
      ? "none"
      : "1px solid rgba(216, 210, 199, 0.6)";

  return (
    <li
      style={{
        borderTop: topBorder,
        paddingTop: entry.seed
          ? "calc(var(--space-block) * 0.6)"
          : isFirst
            ? 0
            : "1.5rem",
        paddingBottom: "1.5rem",
        marginTop: entry.seed ? "var(--space-block)" : 0,
      }}
    >
      <p
        style={{
          fontFamily: "var(--font-serif)",
          fontSize: "var(--text-base)",
          lineHeight: 1.65,
          margin: "0 0 0.5rem 0",
          color: "var(--color-ink)",
        }}
      >
        {entry.author} ({entry.year}). {entry.body}
      </p>
      <RefUrl href={entry.url} />
    </li>
  );
}

function RefUrl({ href }: { href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="ref-url"
      style={{
        fontFamily: "var(--font-mono)",
        fontSize: "0.9em",
        color: "var(--color-muted)",
        textDecoration: "none",
        wordBreak: "break-all",
        display: "inline-block",
      }}
    >
      {href}
      <style jsx>{`
        .ref-url:hover,
        .ref-url:focus {
          color: var(--color-ink);
          text-decoration: underline;
        }
      `}</style>
    </a>
  );
}
