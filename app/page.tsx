"use client"

import { useState } from "react"
import { ChevronDown, Download, GraduationCap, Mail } from "lucide-react"
import { publications, newsItems, researchDirections, scholarUrl } from "@/lib/site-content"

export default function HomePage() {
  const [topic, setTopic] = useState("all")
  const [sort, setSort] = useState("newest")
  const topics = Array.from(new Set(publications.flatMap((paper) => paper.topics))).sort()
  const filtered = publications
    .filter((paper) => topic === "all" || paper.topics.includes(topic))
    .sort((a, b) => {
      if (sort === "topic") return a.topics[0].localeCompare(b.topics[0]) || b.year - a.year
      const difference = a.year - b.year || a.date.localeCompare(b.date)
      return sort === "oldest" ? difference : -difference
    })

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="site-container header-inner">
          <a className="wordmark" href="/">Amirhesam Abedsoltan<span>Machine learning research</span></a>
          <nav className="site-nav" aria-label="Main navigation">
            <a href="#research">Research</a>
            <a href="#news">News</a>
            <a href="#publications">Publications</a>
            <a href="#about">About</a>
            <a className="nav-cv" href="/cv.pdf" target="_blank" rel="noopener noreferrer">CV</a>
          </nav>
        </div>
      </header>

      <main id="main" className="site-container">
        <section id="bio" className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">Computer Science · UC San Diego</p>
            <h1 id="hero-title">Amirhesam<br />Abedsoltan</h1>
            <p className="hero-lead">Understanding how neural networks learn, generalize, and behave.</p>
            <p className="hero-bio">I’m a PhD candidate at UC San Diego, advised by <a href="https://misha.belkin-wang.org/" target="_blank" rel="noopener noreferrer">Mikhail Belkin</a>. My current research focuses on mechanistic interpretability and how post-training changes the internal mechanisms and behavior of language models.</p>
            <p className="hero-bio">I combine learning theory with practical algorithm design, with the longer-term goal of informing more reliable AI alignment.</p>
            <div className="contact-links">
              <a className="primary-link" href="/cv.pdf" target="_blank" rel="noopener noreferrer"><Download size={17} aria-hidden="true" /> Curriculum vitae</a>
              <a href={scholarUrl} target="_blank" rel="noopener noreferrer"><GraduationCap size={19} aria-hidden="true" /> Google Scholar</a>
              <a href="mailto:aabedsoltan@ucsd.edu"><Mail size={17} aria-hidden="true" /> Email</a>
            </div>
          </div>
          <figure className="hero-portrait">
            <img src="/profile.jpg" alt="Amirhesam Abedsoltan" width={280} height={340} fetchPriority="high" />
            <figcaption>PhD candidate, UC San Diego<span>Expected completion · Spring 2027</span></figcaption>
          </figure>
        </section>

        <section id="research" className="page-section" aria-labelledby="research-title">
          <div className="section-heading"><div><p className="eyebrow">Questions that guide my work</p><h2 id="research-title">Research directions</h2></div></div>
          <div className="research-grid">
            {researchDirections.map((direction) => (
              <article className="research-direction" key={direction.title}>
                <h3>{direction.title}</h3>
                <p>{direction.text}</p>
                <a href={direction.href} target="_blank" rel="noopener noreferrer">{direction.linkLabel}</a>
              </article>
            ))}
          </div>
          <p className="research-note">In ongoing work, I’m investigating whether interpretable clusters in LLM activations help explain the coherent roles of individual neurons, and how these roles change during post-training.</p>
        </section>

        <section id="news" className="page-section news-section" aria-labelledby="news-title">
          <div className="section-heading"><div><p className="eyebrow">Updates</p><h2 id="news-title">Recent news</h2></div></div>
          <div className="news-list">
            {newsItems.map((item) => (
              <article className="news-row" key={item.date}>
                <time dateTime={item.date}>{item.label}</time>
                <div><h3>{item.href ? <a href={item.href} target="_blank" rel="noopener noreferrer">{item.title}</a> : item.title}</h3><p>{item.text}</p></div>
              </article>
            ))}
          </div>
        </section>

        <section id="publications" className="page-section" aria-labelledby="publications-title">
          <div className="section-heading publications-heading">
            <div><p className="eyebrow">Papers & preprints</p><h2 id="publications-title">Selected publications</h2></div>
            <a className="section-side-link" href={scholarUrl} target="_blank" rel="noopener noreferrer">Full list on Google Scholar</a>
          </div>
          <div className="publication-controls">
            <div className="select-control"><label htmlFor="topic-filter">Topic</label><div className="select-wrap"><select id="topic-filter" value={topic} onChange={(event) => setTopic(event.target.value)}><option value="all">All research</option>{topics.map((item) => <option key={item} value={item}>{item}</option>)}</select><ChevronDown size={16} aria-hidden="true" /></div></div>
            <div className="select-control"><label htmlFor="publication-sort">Order</label><div className="select-wrap"><select id="publication-sort" value={sort} onChange={(event) => setSort(event.target.value)}><option value="newest">Newest first</option><option value="oldest">Oldest first</option><option value="topic">Topic A–Z</option></select><ChevronDown size={16} aria-hidden="true" /></div></div>
            <p className="publication-count" role="status" aria-live="polite">{filtered.length} {filtered.length === 1 ? "paper" : "papers"}</p>
          </div>
          <div className="publication-list">
            {filtered.map((paper, index) => (
              <article className="publication" key={paper.id}>
                <div className="publication-year"><span className={index === 0 || paper.year !== filtered[index - 1].year || sort === "topic" ? "" : "sr-only"}>{paper.year}</span></div>
                <div className="publication-body">
                  <div className="publication-venue"><span>{paper.venue}</span>{paper.spotlight && <span className="spotlight">Spotlight</span>}</div>
                  <h3><a href={paper.links[0].href} target="_blank" rel="noopener noreferrer">{paper.title}</a></h3>
                  <p className="publication-authors">{paper.authors.map((author, authorIndex) => <span key={author}>{authorIndex > 0 && ", "}{author.startsWith("Amirhesam Abedsoltan") ? <strong>{author}</strong> : author}</span>)}</p>
                  <p className="publication-summary">{paper.summary}</p>
                  <div className="publication-actions">
                    <div className="paper-links">{paper.links.map((link) => <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a>)}</div>
                    <details className="abstract"><summary>Abstract<ChevronDown size={14} aria-hidden="true" /></summary><div><p>{paper.abstract}</p>{paper.equalContribution && <p className="equal-contribution">* Equal contribution.</p>}</div></details>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="page-section" aria-labelledby="about-title">
          <div className="section-heading"><div><p className="eyebrow">Background</p><h2 id="about-title">A little more about me</h2></div></div>
          <div className="background-grid">
            <div><h3 className="subheading">Education</h3><dl className="background-list"><div><dt>PhD, Computer Science</dt><dd>UC San Diego · 2021–present<span>Advisor: Mikhail Belkin · Expected Spring 2027</span></dd></div><div><dt>MS, Computer Science</dt><dd>University of Southern California · 2018–2021</dd></div><div><dt>BS, Electrical Engineering</dt><dd>Sharif University of Technology · 2014–2018</dd></div></dl></div>
            <div><h3 className="subheading">Research, teaching & service</h3><div className="background-list"><div><h4>AI Research Intern · Figma</h4><p>Summer 2025. Developed agentic AI systems for end-to-end webpage design.</p></div><div><h4>Mathematics of Deep Learning</h4><p>Teaching assistant, UC San Diego · Winter 2025 & 2026.</p></div><div><h4>Academic service</h4><p>Local Chair, COLT 2025. Reviewer for ICML, ICLR, NeurIPS, AISTATS, and AAAI.</p></div></div></div>
          </div>
          <div id="hobbies" className="personal-note"><h3>Outside research</h3><p>I enjoy tennis, hiking, and <a href="/books/">reading</a>. Federer’s elegance drew me to tennis; Djokovic’s grit and brilliance kept me watching. On the trail, I enjoy the chance to slow down and explore.</p></div>
        </section>
      </main>

      <footer className="site-footer"><div className="site-container footer-inner"><p>© {new Date().getFullYear()} Amirhesam Abedsoltan</p><div><a href="mailto:aabedsoltan@ucsd.edu">aabedsoltan@ucsd.edu</a><a href={scholarUrl} target="_blank" rel="noopener noreferrer">Google Scholar</a><a href="/cv.pdf" target="_blank" rel="noopener noreferrer">CV</a></div></div></footer>
    </>
  )
}
