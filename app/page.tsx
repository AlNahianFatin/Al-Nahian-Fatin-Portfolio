import { ContactForm } from "../components/ContactForm";
import { SkillMap } from "../components/SkillMap";
import { Glitch } from "../components/Glitch";
import { getPortfolio } from "../services/getPortfolio";
import { Motion } from "../components/Motion";
import { CornerRightDown, Download, Mail, MoveUp, MoveUpRight } from "lucide-react";
import { FaFacebook, FaGithub, FaGlobe, FaInstagram, FaLinkedin, FaTwitter, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

export const dynamic = "force-dynamic";

const socialIcons: Record<string, React.ElementType> = {
  mail: Mail, email: Mail, gmail: Mail, github: FaGithub, facebook: FaFacebook,
  linkedin: FaLinkedin, twitter: FaTwitter, x: FaXTwitter, instagram: FaInstagram,
  youtube: FaYoutube, website: FaGlobe,
};

const categories: Record<string, string> = { LANGUAGE: "Languages", WEB: "Web", SOFTWARE: "Frameworks", DATABASE: "Databases", TOOL: "Tools" };
const years = (a?: Date | null, b?: Date | null) => `${a ? new Date(a).getFullYear() : ""} – ${b ? new Date(b).getFullYear() : "Present"}`;
const out = { target: "_blank", rel: "noopener noreferrer" };

export default async function Home() {
  const { profile: p, settings: s, education, skills, projects, experience, publications, socials, resume } = await getPortfolio();
  const spotlight = projects.find((x) => x.featured) ?? projects[0];
  const others = projects.filter((x) => x.id !== spotlight?.id);
  const groups = Object.keys(categories)
    .map((c) => ({ label: categories[c], skills: skills.filter((k) => k.category === c).map(({ id, name, level }) => ({ id, name, level })) }))
    .filter((g) => g.skills.length);

  const projectLinks = (x: (typeof projects)[number]) => (
    <div className="flex gap-4">
      {x.githubUrl && <a className="link" href={x.githubUrl} {...out}>
        <FaGithub />Source Code</a>}
      {x.liveUrl && <a className="link outline-2 rounded-2xl px-2" href={x.liveUrl} {...out}>Live Link
        <MoveUpRight className="size-4" /></a>}
    </div>
  );
  const chips = (list: string[]) => <div className="flex flex-wrap gap-2">{list.map((t) => <span key={t} className="chip">{t}</span>)}</div>;

  return (
    <main>
      <Motion />
      <section id="home" className="hero relative h-[300svh]">
        <div className="sticky top-0 h-svh overflow-clip">
          {p?.imageUrl && <img src={p.imageUrl} alt={p.name} className="absolute bottom-0 right-0 top-16 h-[calc(100%-4rem)] w-full object-contain object-bottom opacity-35 lg:w-1/2 lg:opacity-100" />}
          <div className="wrap pointer-events-none relative flex h-full flex-col justify-center">
            {p?.availability && (
              /* The outer wrapper handles the one-time rise and zoom animation */
              <div className="zoom-side rise w-fit">
                <p className="flex items-center gap-2 w-fit py-1 px-3 rounded-2xl text-base font-medium bg-(--accent)/20 outline-2 outline-solid outline-(--accent) animate-pulse">
                  <span className="w-2 h-2 bg-(--accent) rounded-full shrink-0"></span>
                  {p.availability}
                </p>
              </div>
            )}



            <p className="mt-10 zoom-side rise text-2xl font-semibold">{p?.name} | {p?.title}</p>
            <div className="zoom-title">
              <h1 className="rise display pointer-events-auto my-4 text-[clamp(2.2rem,min(7vw,11svh),5.5rem)] uppercase lg:max-w-[60%]">
                <Glitch text={s.heroHeadlineText || "Curious mind. Full-stack hands."} />
              </h1>
            </div>
            <div className="zoom-side">
              {p?.shortBio && <p className="max-w-md text-base">{p.shortBio}</p>}
              <div className="pointer-events-auto mt-5 flex flex-wrap gap-3">
                {projects.length > 0 && <a href="#projects" className="btn btn-accent">{s.heroViewProjectsText || "Explore my works"}<CornerRightDown className="size-5" /></a>}
                {resume.map((r) => <a key={r.id} href={r.fileUrl} className="btn" {...out}>
                  <Download className="size-5" />
                  {r.title || "Résumé"}</a>)}
              </div>
            </div>
          </div>
          <p className="zoom-next display wrap">{s.heroSecondaryText || "From working code to experiences people remember."}</p>
        </div>
      </section>

      {skills.length > 0 && (
        <div className="ticker" aria-hidden>
          <div>{[...skills, ...skills].map((k, i) => <span key={i} className="display">{k.name}
            <span className="ml-4">✦</span>
          </span>)}</div>
        </div>
      )}

      <section id="about" className="band">
        <div className="wrap grid gap-8 lg:grid-cols-2">
          <h2 data-fly="left" className="display h2">{p?.aboutTitle || "About me"}</h2>
          <p data-fly="left" className="text-lg leading-relaxed sm:text-xl">{(p?.aboutDescription || p?.shortBio || "").split(" ").map((w, i) => <span key={i} className="lit">{w} </span>)}</p>
        </div>
      </section>

      {spotlight && (
        <section id="projects" className="band">
          <div className="wrap">
            <h2 data-fly="left" className="display h2">{s.projectHeadingText || "Things I’ve built"}</h2>
            {s.projectDescriptionText && <p data-fly="left" className="muted mt-4">{s.projectDescriptionText}</p>}
            {[spotlight, ...others].map((x, i) => (
              <article key={x.id} className="project mt-12 grid items-center gap-6 lg:grid-cols-12">
                <div data-fly={i % 2 ? "right" : "left"} className={`lg:col-span-7 ${i % 2 ? "lg:order-2" : ""}`}>
                  {x.imageUrl && <a href={x.imageUrl} {...out} className="shot"><img src={x.imageUrl} alt={x.title} className="zoom w-full" /></a>}
                </div>
                <div data-fly="up" className="space-y-3 lg:col-span-5">
                  <p className="display text-3xl" style={{ color: "var(--accent)" }}>{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="display text-2xl sm:text-3xl">{x.title}</h3>
                  <p>{x.description}</p>
                  {!!x.features?.length && (
                    <ul className="space-y-2">
                      {x.features.map((feature, j) => (
                        <li key={j} className="flex gap-3">
                          <span aria-hidden style={{ color: "var(--accent)" }}>✦</span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {chips(x.technologies)}
                  {projectLinks(x)}
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {groups.length > 0 && (
        <section id="skills" className="band">
          <div className="wrap">
            <h2 data-fly="left" className="display h2">{s.skillHeadingText || "My toolkit"}</h2>
            {s.skillDescriptionText && <p data-fly="left" className="muted mt-4">{s.skillDescriptionText}</p>}
            <div data-fly="pop"><SkillMap groups={groups} /></div>
          </div>
        </section>
      )}

      {experience.length + education.length > 0 && (
        <section id="journey" className="band">
          <div className="wrap space-y-20">
            {experience.length > 0 && (
              <div>
                <h2 data-fly="left" className="display h2 mb-4">{s.experienceHeadingText || "Experience"}</h2>
                <p data-fly="left" className="muted mb-8">{s.experienceDescriptionText}</p>
                <div className="timeline">
                  {experience.map((x, i) => (
                    <div key={x.id} className="node"><article data-fly={i % 2 ? "right" : "left"} className="card row">
                      <p className="muted">{years(x.startDate, x.endDate)}</p>
                      <div><h3 className="text-lg font-semibold">{x.role}</h3><p>{x.company}</p>{x.task && <p className="muted mt-2 max-w-2xl">{x.task}</p>}</div>
                    </article></div>
                  ))}
                </div>
              </div>
            )}
            {education.length > 0 && (
              <div>
                <h2 data-fly="left" className="display h2 mb-4">{s.educationHeadingText || "Education"}</h2>
                <p data-fly="left" className="muted mb-8">{s.educationDescriptionText}</p>
                <div className="timeline">
                  {education.map((e) => (
                    <div key={e.id} className="node"><article data-fly="up" className={`card grid items-center gap-6 ${e.imageUrl ? "md:grid-cols-2" : ""}`}>
                      {e.imageUrl && <a href={e.imageUrl} {...out} className="shot"><img src={e.imageUrl} alt={e.institution} className="zoom aspect-video w-full h-60 object-contain rounded-2xl" /></a>}
                      <div className="flex flex-col relative">
                        {/* Flex container to push the badge to the top right row */}
                        <div className="flex items-center justify-between gap-4">
                          <p className="muted">{years(e.startDate, e.endDate)}</p>

                          {e.gpa != null && (
                            <p className="w-fit px-2 rounded-2xl bg-(--accent) text-(--bg) font-medium text-sm">
                              {e.gpa != null && `GPA ${e.gpa}`}
                            </p>
                          )}
                        </div>

                        <h3 className="display mt-2 text-xl">{e.degree} in {e.field}{e.major ? `, major in ${e.major}` : ""}</h3>
                        <p className="mt-2 font-semibold">{e.institution}{e.location ? `, ${e.location}` : ""}</p>
                        {e.description && <p className="muted mt-2">{e.description}</p>}
                      </div>
                    </article></div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {publications.length > 0 && (
        <section id="publications" className="band">
          <div className="wrap">
            <h2 data-fly="left" className="display h2 mb-4">{s.publicationHeadingText || "Research and publications"}</h2>
            <p data-fly="left" className="muted mb-8">{s.publicationDescriptionText}</p>
            <div className="timeline">
              {publications.map((x) => (
                <div key={x.id} className="node"><article data-fly="flip" className={`card grid items-center gap-6 ${x.imageUrl ? "md:grid-cols-2" : ""}`}>
                  {x.imageUrl && <a href={x.imageUrl} {...out} className="shot"><img src={x.imageUrl} alt={x.title} className="zoom aspect-video w-full object-contain" /></a>}
                  <div>
                    <p className="muted">{x.status === "ONGOING" ? "Ongoing" : "Completed"}{x.publicationDate && `, ${new Date(x.publicationDate).getFullYear()}`}</p>
                    <h3 className="display mt-2 text-xl">{x.title}</h3>
                    <p className="font-semibold">{x.publisher}</p>
                    <p className="muted mt-2">{x.description}</p>
                    {x.url &&
                      <a className="link mt-3" href={x.url} {...out}>
                        Read publication
                        <MoveUpRight className="size-4" />
                      </a>}
                  </div>
                </article></div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section id="contact" className="band">
        <div className="wrap grid gap-10 lg:grid-cols-2">
          <div data-fly="left">
            <h2 className="display h2">{s.contactHeadingText || "Have something to share?"}</h2>
            <p className="muted mt-5 max-w-md">{s.contactDescriptionText}</p>
            <div className="mt-6 space-y-1">
              {p?.email && <p>{p.email}</p>}
              {p?.phone && <p>{p.phone}</p>}
              {p?.location && <p>{p.location}</p>}
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {socials.map(s => { const Icon = socialIcons[s.platform?.toLowerCase().trim()]; return <a key={s.id} href={s.url} target="_blank" rel="noopener noreferrer" className="btn btn-accent inline-flex items-center gap-2 px-3! py-2! text-xs">{Icon && <Icon size={14} />} {s.platform || s.label}</a>; })}
            </div>
          </div>
          <div data-fly="right">
            <ContactForm heading={s.contactFormHeadingText} description={s.contactFormDescriptionText} /></div>
        </div>
      </section>

      <footer className="foot overflow-clip w-full">
        <p className="wrap display mb-10 text-[clamp(2rem,7vw,5.5rem)] text-center uppercase"><Glitch text={p?.name || ""} /></p>
        <div className="wrap flex flex-wrap items-center justify-around gap-6">
          <p>&copy; {new Date().getFullYear()} {p?.name}</p>
          {
            process.env.PORTFOLIO_GITHUB_LINK &&
            <a href={process.env.PORTFOLIO_GITHUB_LINK} target="_blank" rel="noopener noreferrer" className="text-slate-300 hover:text-white">
              <FaGithub className="size-6" />
            </a>
          }
        </div>
        <div className="fixed right-4 bottom-4 z-50 flex items-center justify-center w-auto rounded-full bg-(--accent) p-3 shadow-lg">
          <a href="#home" className="flex items-center gap-2 text-sm font-medium">
            <MoveUp className="size-4" />
          </a>
        </div>
      </footer>
    </main>
  );
}
