export default function PortfolioStarter() {
  const projects = [
    {
      title: "Carpooling Backend",
      description:
          "Java / Spring Boot backend for a carpooling platform with REST APIs, business logic, and scalable backend structure.",
      tech: ["Java", "Spring Boot", "REST API", "PostgreSQL"],
      github: "https://github.com/Gmiden/carpooling-backend",
    },
    {
      title: "Carpooling Frontend",
      description:
          "Frontend application for a carpooling platform with a clean and responsive user experience.",
      tech: ["Angular", "TypeScript", "HTML", "CSS"],
      github: "https://github.com/Gmiden/covoiturage-front-end",
    },
    {
      title: "Java Practice",
      description:
          "Multi-module repository for algorithms, benchmarking, architecture experiments, and Java library playgrounds.",
      tech: ["Java", "Maven", "JUnit", "JMH"],
      github: "https://github.com/Gmiden/java-practice",
    },
  ];

  const skills = [
    "Java",
    "Spring Boot",
    "Angular",
    "TypeScript",
    "SQL",
    "PostgreSQL",
    "Kafka",
    "Hibernate / JPA",
    "REST APIs",
    "JUnit",
    "Docker",
    "GitHub",
  ];

  const languages = ["Arabic", "French", "English"];
  const hobbies = ["Chess", "Anime"];

  return (
      <div className="min-h-screen bg-slate-950 text-slate-100">
        <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/85 backdrop-blur">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
            <div>
              <h1 className="text-xl font-bold tracking-tight">Belgacem Gmiden</h1>
              <p className="text-sm text-slate-400">Full-stack Java / Angular Developer</p>
            </div>
            <nav className="hidden gap-6 text-sm text-slate-300 md:flex">
              <a href="#about" className="hover:text-white">About</a>
              <a href="#skills" className="hover:text-white">Skills</a>
              <a href="#projects" className="hover:text-white">Projects</a>
              <a href="#profile" className="hover:text-white">Profile</a>
              <a href="#contact" className="hover:text-white">Contact</a>
            </nav>
          </div>
        </header>

        <main>
          <section className="mx-auto grid max-w-6xl gap-10 px-6 py-20 md:grid-cols-[1.3fr_0.9fr] md:items-center">
            <div>
              <p className="mb-3 inline-block rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-300">
                Available for backend / full-stack opportunities
              </p>
              <h2 className="text-4xl font-bold leading-tight md:text-5xl">
                Building robust backend systems and modern web applications.
              </h2>
              <p className="mt-6 text-base leading-8 text-slate-300 md:text-lg">
                I’m a full-stack developer with 10+ years of experience working with Java,
                Spring Boot, Angular, APIs, databases, and enterprise applications.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                    href="#projects"
                    className="rounded-2xl bg-white px-5 py-3 text-sm font-medium text-slate-950 shadow-lg hover:opacity-90"
                >
                  View Projects
                </a>
                <a
                    href="#contact"
                    className="rounded-2xl border border-slate-700 px-5 py-3 text-sm font-medium text-white hover:bg-slate-900"
                >
                  Contact Me
                </a>
              </div>
            </div>


            <div className="rounded-[2rem] border border-slate-800 bg-gradient-to-br from-slate-900 to-slate-950 p-6 shadow-2xl">
              <div className="rounded-[1.5rem] border border-slate-800 bg-slate-900 p-5">
                <div className="flex flex-col items-center text-center">
                  <div className="mb-5 flex h-80 w-80 items-center justify-center overflow-hidden rounded-full border-4 border-slate-700 bg-slate-800 text-sm text-slate-400">
                    <img
                        src="/src/assets/profile.jpg"
                        alt="Belgacem Gmiden"
                        className="h-full w-full object-cover"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                          e.currentTarget.parentElement.append('Your photo');
                        }}
                    />
                  </div>
                  <h3 className="text-2xl font-semibold">Belgacem Gmiden</h3>
                  <p className="mt-2 text-sm text-slate-400">Java / Spring Boot / Angular</p>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-slate-800 p-4">
                    <p className="text-2xl font-bold">10+</p>
                    <p className="mt-1 text-sm text-slate-400">Years experience</p>
                  </div>
                  <div className="rounded-2xl bg-slate-800 p-4">
                    <p className="text-2xl font-bold">Full-stack</p>
                    <p className="mt-1 text-sm text-slate-400">Java & Angular</p>
                  </div>
                  <div className="rounded-2xl bg-slate-800 p-4">
                    <p className="text-2xl font-bold">Backend</p>
                    <p className="mt-1 text-sm text-slate-400">APIs & business logic</p>
                  </div>
                  <div className="rounded-2xl bg-slate-800 p-4">
                    <p className="text-2xl font-bold">Clean Code</p>
                    <p className="mt-1 text-sm text-slate-400">Maintainable design</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section id="about" className="mx-auto max-w-6xl px-6 py-8">
            <div className="rounded-[2rem] border border-slate-800 bg-slate-900 p-8 md:p-10">
              <h3 className="text-2xl font-semibold">About Me</h3>
              <p className="mt-4 max-w-3xl leading-8 text-slate-300">
                I design and build backend services, frontend applications, and full-stack systems.
                My work focuses on maintainable architecture, business-oriented features, clean APIs,
                and practical software quality.
              </p>
            </div>
          </section>

          <section id="skills" className="mx-auto max-w-6xl px-6 py-12">
            <h3 className="text-2xl font-semibold">Tech Stack</h3>
            <div className="mt-6 flex flex-wrap gap-3">
              {skills.map((skill) => (
                  <span
                      key={skill}
                      className="rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-sm text-slate-200"
                  >
                {skill}
              </span>
              ))}
            </div>
          </section>

          <section id="projects" className="mx-auto max-w-6xl px-6 py-12">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h3 className="text-2xl font-semibold">Featured Projects</h3>
                <p className="mt-2 text-slate-400">
                  A selection of projects that reflect my backend and full-stack experience.
                </p>
              </div>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {projects.map((project) => (
                  <article
                      key={project.title}
                      className="rounded-[2rem] border border-slate-800 bg-slate-900 p-6 shadow-xl transition-transform hover:-translate-y-1"
                  >
                    <h4 className="text-xl font-semibold">{project.title}</h4>
                    <p className="mt-3 text-sm leading-7 text-slate-300">{project.description}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tech.map((item) => (
                          <span
                              key={item}
                              className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300"
                          >
                      {item}
                    </span>
                      ))}
                    </div>
                    <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-6 inline-block rounded-2xl border border-slate-700 px-4 py-2 text-sm font-medium hover:bg-slate-800"
                    >
                      View on GitHub
                    </a>
                  </article>
              ))}
            </div>
          </section>

          <section id="profile" className="mx-auto max-w-6xl px-6 py-12">
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-[2rem] border border-slate-800 bg-slate-900 p-8">
                <h3 className="text-2xl font-semibold">Languages</h3>
                <div className="mt-5 flex flex-wrap gap-3">
                  {languages.map((language) => (
                      <span
                          key={language}
                          className="rounded-full border border-slate-700 bg-slate-800 px-4 py-2 text-sm text-slate-200"
                      >
                    {language}
                  </span>
                  ))}
                </div>
              </div>

              <div className="rounded-[2rem] border border-slate-800 bg-slate-900 p-8">
                <h3 className="text-2xl font-semibold">Hobbies</h3>
                <div className="mt-5 flex flex-wrap gap-3">
                  {hobbies.map((hobby) => (
                      <span
                          key={hobby}
                          className="rounded-full border border-slate-700 bg-slate-800 px-4 py-2 text-sm text-slate-200"
                      >
                    {hobby}
                  </span>
                  ))}
                </div>
                <p className="mt-5 text-sm leading-7 text-slate-400">
                  Outside development, I enjoy strategy games like chess and creative storytelling through anime.
                </p>
              </div>
            </div>
          </section>

          <section id="contact" className="mx-auto max-w-6xl px-6 py-16">
            <div className="rounded-[2rem] border border-slate-800 bg-gradient-to-br from-slate-900 to-slate-950 p-8 text-center md:p-10">
              <h3 className="text-2xl font-semibold">Contact</h3>
              <p className="mt-4 leading-8 text-slate-300">
                Interested in working together or discussing a backend or full-stack opportunity?
                Feel free to reach out.
              </p>
              <div className="mx-auto mt-8 grid max-w-3xl gap-4 md:grid-cols-3">
                <a
                    href="https://github.com/Gmiden"
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-2xl border border-slate-700 bg-slate-900 px-5 py-4 text-sm font-medium text-white hover:bg-slate-800"
                >
                  GitHub
                </a>
                <a
                    href="https://www.linkedin.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-2xl border border-slate-700 bg-slate-900 px-5 py-4 text-sm font-medium text-white hover:bg-slate-800"
                >
                  LinkedIn
                </a>
                <a
                    href="mailto:your-email@example.com"
                    className="rounded-2xl bg-white px-5 py-4 text-sm font-medium text-slate-950 hover:opacity-90"
                >
                  Email Me
                </a>
              </div>
              <p className="mt-6 text-sm text-slate-500">
                Replace the LinkedIn URL, email, and photo with your own details.
              </p>
            </div>
          </section>
        </main>
      </div>
  );
}
