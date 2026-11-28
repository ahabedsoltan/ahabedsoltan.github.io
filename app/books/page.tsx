import type { Metadata } from "next"
import { scholarUrl } from "@/lib/site-content"

export const metadata: Metadata = {
  title: "Reading",
  description: "Books and personal reading notes from Amirhesam Abedsoltan.",
}

const books = [
  { title: "Man’s Search for Meaning", author: "Viktor E. Frankl", category: "Memoir & meaning", image: "/men_search_meaning.jpg", notes: "Caught between free will and destiny, we face the question: do we discover meaning, create it, or leave it as our legacy?" },
  { title: "Sapiens: A Brief History of Humankind", author: "Yuval Noah Harari", category: "History", image: "/sapiens.jpg", notes: "How did we get where we are? A short introduction to a very long story." },
]

export default function BooksPage() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header"><div className="site-container header-inner"><a className="wordmark" href="/">Amirhesam Abedsoltan<span>Machine learning research</span></a><nav className="site-nav" aria-label="Main navigation"><a href="/#research">Research</a><a href="/#publications">Publications</a><a href="/#about">About</a><a className="nav-cv" href="/cv.pdf" target="_blank" rel="noopener noreferrer">CV</a></nav></div></header>
      <main id="main" className="site-container">
        <section className="reading-intro"><p className="eyebrow">Outside research</p><h1>On my bookshelf</h1><p>A few books that have stayed with me, with notes on the questions they raise.</p></section>
        <section className="reading-list" aria-label="Books and notes">
          {books.map((book) => (
            <article className="book-entry" key={book.title}>
              <img src={book.image} alt={`${book.title} cover`} width={120} height={176} />
              <div><p className="eyebrow">{book.category}</p><h2>{book.title}</h2><p className="book-author">{book.author}</p><p className="book-notes">{book.notes}</p></div>
            </article>
          ))}
        </section>
        <p className="reading-end">An evolving collection. More notes as I read.</p>
      </main>
      <footer className="site-footer"><div className="site-container footer-inner"><p>© {new Date().getFullYear()} Amirhesam Abedsoltan</p><div><a href="mailto:aabedsoltan@ucsd.edu">Email</a><a href={scholarUrl} target="_blank" rel="noopener noreferrer">Google Scholar</a><a href="/">Home</a></div></div></footer>
    </>
  )
}
