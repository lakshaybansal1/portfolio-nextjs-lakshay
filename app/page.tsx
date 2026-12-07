const projects: {title: string; description: string; stack: string; live?: string; code?: string}[] = [
  {
    "title": "AI Photo Forensic Detector",
    "description": "Capstone runner-up. Compared camera metadata with model predictions to flag inconsistencies for review. I presented the history and selective report-export features.",
    "stack": "Python • FastAPI • PyTorch • Next.js • React Native",
    "code": "https://github.com/FBQuark/photo-forensic-detector"
  },
  {
    "title": "GENESIS — Strategy Discovery Research",
    "description": "Research prototype that learns finite-state rules from examples. Compare evolutionary and random search on 7,936 held-out binary strings in the password-protected demo.",
    "stack": "Python • JavaScript • Evolutionary Search • Next.js",
    "live": "/genesis"
  },
  {
    "title": "GENESIS Coin (GNC) — Blockchain Research",
    "description": "Independent cryptocurrency prototype under active development, exploring blockchain protocol design, transaction validation, security, and scalability. Not yet launched.",
    "stack": "Blockchain • Cryptography • Distributed Systems",
    "live": "/genesis-coin"
  },
  {
    "title": "CarryLocal — Albany Moving Help",
    "description": "Local moving-help marketplace with separate hirer and worker accounts, job listings, applications, and booking status tracking.",
    "stack": "Next.js • PostgreSQL • Auth.js • Stripe • Tailwind CSS",
    "live": "https://labourieinusa.netlify.app/",
    "code": "https://github.com/lakshaybansal1/Labourie"
  },
  {
    "title": "Package Assignment and Routing System",
    "description": "Vehicle-routing optimization platform implementing Genetic Algorithms, Ant Colony Optimization, and Simulated Annealing on real-world road-network data.",
    "stack": "Python • Genetic Algorithm • Ant Colony Optimization • Simulated Annealing"
  },
  {
    "title": "Tran Language Compiler & Interpreter",
    "description": "Custom programming language implementation featuring lexical analysis, recursive-descent parsing, abstract syntax trees, runtime execution, and unit testing.",
    "stack": "Java • Compilers • Recursive-Descent Parsing • JUnit",
    "code": "https://github.com/lakshaybansal1/tran-language-spec"
  },
  {
    "title": "Nimbus AI — Stock Analytics Platform",
    "description": "AI-powered stock market analytics platform providing investment insights, financial visualizations, strategy evaluation, and portfolio analysis.",
    "stack": "Next.js • Python • Supabase • PostgreSQL • Vercel"
  },
  {
    "title": "Java CPU & Cache Simulator",
    "description": "Cycle-accurate processor simulator featuring a custom instruction set architecture, two-pass assembler, memory hierarchy, and multi-level cache simulation.",
    "stack": "Java • Computer Architecture • JUnit • Custom ISA",
    "code": "https://github.com/lakshaybansal1/java-cpu-simulator"
  }
];

const github = "https://github.com/lakshaybansal1";
const linkedin = "https://www.linkedin.com/in/lakshay-bansal-274564220";
const navigation = [
  ["Work", "#projects"], ["Experience", "#experience"], ["Skills", "#skills"],
  ["Education", "#education"], ["About", "#about"], ["Contact", "#contact"],
];
const skills = [
  ["Data pipelines", "SQL, Python, FME Flow, AWS S3, SFTP, data validation"],
  ["Backend", "FastAPI, Flask, Node.js, REST APIs, authentication"],
  ["Databases", "MySQL, PostgreSQL, MongoDB, Firebase, Supabase"],
  ["Web & mobile", "TypeScript, JavaScript, React, Next.js, React Native, Tailwind CSS"],
  ["Infrastructure", "Docker, Kubernetes, Git, GitHub, CI/CD, Vercel, Postman"],
  ["Additional languages", "Java, C, C++"],
];
const heading = "text-3xl font-bold leading-tight tracking-tight sm:text-5xl";
const section = "border-t border-stone-700 py-12 sm:py-20";
const action = "inline-flex rounded-full border border-stone-600 px-4 py-2 text-sm font-semibold text-stone-100 hover:border-teal-400 hover:text-teal-300";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#101314] text-stone-100">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-30 focus:bg-[#191e20] focus:p-3">Skip to content</a>
      <header className="border-b border-stone-700">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-5 sm:flex-row sm:items-center sm:justify-between">
          <a href="#hero" className="w-fit font-bold text-stone-100 hover:text-teal-300">Lakshay Bansal</a>
          <nav aria-label="Primary navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
            {navigation.map(([label, href]) => <a key={href} className="hover:text-teal-300 hover:underline" href={href}>{label}</a>)}
            <a className={action} href="/resume.pdf">Résumé</a>
          </nav>
        </div>
      </header>

      <main id="main" tabIndex={-1} className="mx-auto max-w-6xl px-5">
        <section id="hero" className="grid gap-8 py-14 sm:py-24 lg:grid-cols-[2fr_1fr] lg:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-teal-300">Albany, New York</p>
            <h1 className="mt-4 text-5xl font-bold leading-none sm:text-7xl">Lakshay Bansal</h1>
            <p className="mt-4 text-2xl font-semibold text-teal-200 sm:text-4xl">Data &amp; Backend Engineer</p>
            <p className="mt-5 max-w-xl text-lg text-stone-300">
              I build and troubleshoot healthcare data pipelines at Levrx Technology.
              Outside work, I build tools for image forensics, routing, and strategy discovery.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#projects" className="rounded-full bg-teal-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-800 hover:text-white">Explore my work</a>
              <a href="#contact" className={action}>Get in touch</a>
            </div>
          </div>
          <aside aria-label="Engineering focus" className="border-l-2 border-teal-500 pl-5">
            <p className="text-base font-semibold">Production ETL</p>
            <p className="mt-1 text-sm text-stone-300">SQL · Python · FME · AWS S3</p>
            <p className="mt-4 text-base font-semibold">B.S. Computer Science, cum laude</p>
            <p className="mt-1 text-sm text-stone-300">University at Albany</p>
          </aside>
        </section>

        <section id="projects" className={section}>
          <h2 className={heading}>Selected work</h2>
          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            {projects.map((project, index) => (
              <article key={project.title} className={index < 2 ? "flex flex-col rounded-2xl bg-teal-950 p-6 text-white sm:p-8" : "flex flex-col rounded-2xl border border-stone-700 bg-[#191e20] p-6"}>
                <h3 className="text-2xl font-bold">{project.title}</h3>
                <p className={index < 2 ? "mt-3 text-teal-50" : "mt-3 text-stone-300"}>{project.description}</p>
                <p className={index < 2 ? "mb-4 mt-3 text-sm text-teal-200" : "mb-4 mt-3 text-sm text-stone-400"}>{project.stack}</p>
                {(project.live || project.code) && (
                  <div className="mt-auto flex flex-wrap gap-4 text-sm font-semibold">
                    {project.live && <a className="underline hover:text-teal-300" href={project.live}>{(project.live === "/genesis" || project.live === "/genesis-coin") ? "Private demo" : "Open live project"}</a>}
                    {project.code && <a className="underline hover:text-teal-300" href={project.code}>View source</a>}
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className={section}>
          <div className="grid gap-6 sm:grid-cols-[1fr_2fr]">
            <h2 className={heading}>Experience</h2>
            <article className="border-l-2 border-teal-500 pl-5 sm:pl-8">
              <p className="font-semibold text-teal-300">June 2026 – Present · Troy, New York</p>
              <h3 className="mt-2 text-3xl font-bold">ETL Developer</h3>
              <p className="text-lg text-stone-300">Levrx Technology, Inc.</p>
              <ul className="mt-5 list-disc space-y-3 pl-5 text-stone-300">
                <li>Build and maintain production pipelines for healthcare and pharmacy benefit data.</li>
                <li>Use FME, SQL, Python, and AWS S3 to ingest files, transform records, and validate outputs.</li>
                <li>Create reusable preprocessors and loaders to automate recurring client workflows.</li>
                <li>Investigate failed runs, reconcile source files against database records, and coordinate fixes with engineers and analysts.</li>
              </ul>
            </article>
          </div>
        </section>

        <section id="skills" className={section}>
          <h2 className={heading}>Technical skills</h2>
          <dl className="mt-6 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map(([name, detail]) => (
              <div key={name} className="border-b border-stone-700 py-4">
                <dt className="text-lg font-bold">{name}</dt>
                <dd className="mt-1 text-stone-300">{detail}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="education" className={section}>
          <div className="grid gap-6 sm:grid-cols-[1fr_2fr]">
            <h2 className={heading}>Education</h2>
            <div>
              <h3 className="text-2xl font-bold">University at Albany, SUNY</h3>
              <p className="mt-1 text-lg">B.S. in Computer Science · Cum Laude</p>
              <p className="mt-1 text-sm text-stone-300">Albany, New York · May 2026</p>
              <p className="mt-3 text-stone-300">Coursework in algorithms, databases, operating systems, networks, cryptography, software engineering, machine learning, and AI.</p>
            </div>
          </div>
        </section>

        <section id="achievements" className={section}>
          <h2 className={heading}>Honors &amp; certifications</h2>
          <div className="mt-7 grid gap-7 sm:grid-cols-2">
            <div>
              <h3 className="text-xl font-bold">Honors</h3>
              <ul className="mt-3 space-y-3 text-stone-300">
                <li>Runner-up, Best Computer Science Capstone Project · May 2026</li>
                <li>Dean&apos;s List, University at Albany · Spring 2026</li>
                <li>Second place, AI2EM Competition · April 2024</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold">Certifications</h3>
              <ul className="mt-3 space-y-3 text-stone-300">
                <li>Stanford University · Algorithms and Introduction to Statistics</li>
                <li>IBM · Introduction to Artificial Intelligence and Introduction to Hardware and Operating Systems</li>
                <li>Great Learning · SQL for Data Science</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="about" className={section}>
          <div className="grid gap-6 sm:grid-cols-[1fr_2fr]">
            <h2 className={heading}>About me</h2>
            <p className="max-w-2xl text-xl text-stone-300">
              I like tracing a problem from the incoming file or API request to the output someone relies on.
              That might mean figuring out why an ETL run rejected a batch, or designing an experiment to see
              whether a learned rule still works on inputs it has never seen.
            </p>
          </div>
        </section>

        <section id="contact" className="mb-12 rounded-3xl bg-teal-950 px-6 py-10 text-white sm:px-12 sm:py-14">
          <h2 className={heading}>Let&apos;s connect</h2>
          <p className="mt-3 max-w-xl text-lg text-teal-50">I&apos;m interested in data engineering, backend systems, and applied AI. Reach out about a role, a project, or an engineering problem you&apos;re working on.</p>
          <div className="mt-6 flex flex-wrap gap-4 text-sm font-semibold">
            <a className="underline hover:text-teal-200" href="mailto:lakshaybansal655@gmail.com">Email me</a>
            <a className="underline hover:text-teal-200" href={linkedin}>LinkedIn</a>
            <a className="underline hover:text-teal-200" href={github}>GitHub</a>
            <a className="underline hover:text-teal-200" href="/resume.pdf">Résumé</a>
          </div>
        </section>
      </main>

      <footer className="border-t border-stone-700">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-6 text-sm text-stone-300">
          <p>© {new Date().getFullYear()} Lakshay Bansal</p>
          <a className="underline hover:text-teal-300" href="#hero">Back to top</a>
        </div>
      </footer>
    </div>
  );
}
