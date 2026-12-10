import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowDown, ArrowUpRight, Linkedin, Menu, X, Code2, Sparkles, MessageCircle } from 'lucide-react'
import './style.css'

const skills = [
  ['Frontend', 'React.js', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap', 'jQuery', 'AJAX', 'JSON', 'XML'],
  ['Backend', 'Core PHP', 'Advanced PHP', 'Laravel', 'CodeIgniter', 'MVC Architecture', 'REST APIs', 'API Integration'],
  ['CMS & Ecommerce', 'WordPress', 'Custom Themes', 'Plugin Development', 'WooCommerce', 'Shopify', 'Wix', 'Squarespace', 'Webflow'],
  ['Databases', 'MySQL', 'PostgreSQL', 'MariaDB', 'MongoDB', 'Query Optimization', 'Indexing', 'Stored Procedures'],
  ['Cloud & Version Control', 'AWS', 'Microsoft Azure', 'Git', 'GitHub', 'GitLab', 'Chrome DevTools'],
  ['AI & Productivity', 'ChatGPT', 'GitHub Copilot', 'Google Gemini', 'Claude AI', 'Jira', 'Trello', 'Asana'],
  ['Performance & Security', 'Caching', 'OPcache', 'Redis', 'Memcached', 'Debugging', 'XSS Prevention', 'CSRF Prevention', 'SQL Injection Prevention'],
  ['Payments & Workflow', 'PayPal', 'Stripe', 'Razorpay', 'Scrum', 'Kanban', 'Agile Workflow']
]

const projects = [
  { number: '01', name: 'Web Applications', type: 'Custom development', description: 'Business-focused web experiences built around practical requirements.', tags: ['PHP', 'JavaScript', 'MySQL'] },
  { number: '02', name: 'WordPress Websites', type: 'CMS development', description: 'Responsive WordPress websites with flexible content and custom functionality.', tags: ['WordPress', 'PHP', 'ACF'] },
  { number: '03', name: 'Ecommerce Stores', type: 'Online commerce', description: 'Storefront experiences designed to make product discovery and shopping simple.', tags: ['Shopify', 'WooCommerce', 'CSS'] }
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [typed, setTyped] = useState('')
  const roles = ['Web Developer', 'PHP & Laravel Developer', 'WordPress Specialist', 'React.js Developer']
  useEffect(() => {
    let role = 0
    let pos = 0
    let deleting = false
    let pauseUntil = 0
    const timer = setInterval(() => {
      if (Date.now() < pauseUntil) return
      const word = roles[role]
      if (!deleting) {
        pos += 1
        setTyped(word.slice(0, pos))
        if (pos >= word.length) {
          deleting = true
          pauseUntil = Date.now() + 1050
        }
      } else {
        pos -= 1
        setTyped(word.slice(0, pos))
        if (pos <= 0) {
          deleting = false
          role = (role + 1) % roles.length
        }
      }
    }, 85)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('visible')
    }), { threshold: 0.12 })
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const closeMenu = () => setMenuOpen(false)
  return <div>
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <header className="nav-wrap">
      <nav className="nav container">
        <a className="brand" href="#home">AK<span>.</span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {['About', 'Skills', 'Projects', 'Contact'].map(item => <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>)}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15}/></a>
        </div>
      </nav>
    </header>

    <main>
      <section className="hero container" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot"/> AVAILABLE FOR THE RIGHT OPPORTUNITY</div>
          <p className="hello">Hello, I'm</p>
          <h1>Adnan <span>Khan</span><i>.</i></h1>
          <div className="role-line"><span>{typed}</span><b className="cursor">|</b></div>
          <p className="hero-text">I build modern, responsive and user-friendly web experiences — from custom websites and ecommerce stores to dynamic web applications.</p>
          <div className="hero-actions">
            <a className="button primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
            <a className="button secondary" href="#contact">Get in touch <MessageCircle size={17}/></a>
          </div>
          <div className="hero-meta"><span><strong>6+</strong> Years of experience</span><span className="meta-line"/><span><strong>Web</strong> Development</span></div>
        </div>
        <div className="hero-visual">
          <div className="photo-glow"/>
          <div className="photo-frame"><img src={`${import.meta.env.BASE_URL}adnan-khan.png`} alt="Adnan Khan" /></div>
          <div className="float-card code-card"><Code2 size={18}/><span><b>Clean code</b><small>Thoughtful solutions</small></span></div>
          <div className="float-card exp-card"><Sparkles size={18}/><span><b>6 Years+</b><small>Building for the web</small></span></div>
          <div className="orbit orbit-a"/><div className="orbit orbit-b"/>
        </div>
        <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></a>
      </section>

      <section className="section container reveal" id="about">
        <div className="section-kicker">01 / ABOUT ME</div>
        <div className="about-grid">
          <h2>Turning ideas<br/>into <span>digital reality.</span></h2>
          <div className="about-copy">
            <p>I'm Adnan Khan, a web developer with 6 years of experience creating and maintaining websites and web applications. I enjoy solving problems, learning modern technologies and turning business needs into reliable digital products.</p>
            <p>My work spans frontend development, PHP-based backend development, content management systems and ecommerce platforms. I focus on clean interfaces, responsive layouts and maintainable code.</p>
            <div className="about-facts"><div><b>6+</b><small>Years experience</small></div><div><b>Full-stack</b><small>Development mindset</small></div><div><b>End-to-end</b><small>Web solutions</small></div></div>
          </div>
        </div>
      </section>

      <section className="section container reveal" id="skills">
        <div className="section-kicker">02 / MY TOOLKIT</div>
        <div className="section-heading"><h2>Skills & <span>technologies</span></h2><p>Tools I use to bring ideas to life.</p></div>
        <div className="skill-grid">{skills.map(([group, ...items], i) => <article className="skill-card" key={group} style={{'--delay': `${i * 100}ms`}}><div className="skill-icon"><Code2 size={20}/></div><h3>{group}</h3><div className="tags">{items.map(item => <span key={item}>{item}</span>)}</div></article>)}</div>
      </section>

      <section className="section container reveal" id="projects">
        <div className="section-kicker">03 / SELECTED WORK</div>
        <div className="section-heading"><h2>What I <span>build</span></h2><p>A snapshot of the types of solutions I work on.</p></div>
        <div className="project-grid">{projects.map(project => <article className="project-card" key={project.number}><div className="project-top"><span>{project.number} / CASE STUDY</span><ArrowUpRight size={19}/></div><div className="project-art"><div className="art-window"><div className="window-dots"><i/><i/><i/></div><div className="art-lines"><b/><b/><b/></div><div className="art-blocks"><i/><i/><i/></div></div></div><p className="project-type">{project.type}</p><h3>{project.name}</h3><p className="project-desc">{project.description}</p><div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div></article>)}</div>
        <p className="project-note">These are portfolio capability showcases. Add your live project links and screenshots before publishing.</p>
      </section>

      <section className="section container reveal" id="contact">
        <div className="contact-panel">
          <div className="section-kicker">04 / CONTACT</div>
          <h2>Have a project<br/>in <span>mind?</span></h2>
          <p>I'm open to discussing web development opportunities, collaborations and interesting projects.</p>
          <div className="contact-actions">
            <a className="button primary" href="https://wa.me/917983638501" target="_blank" rel="noreferrer">Chat on WhatsApp <MessageCircle size={17}/></a>
            <a className="button secondary" href="https://www.linkedin.com/in/adnan-khan-b42ab8178/" target="_blank" rel="noreferrer">Connect on LinkedIn <Linkedin size={17}/></a>
          </div>
          <div className="contact-foot"><span>ADNAN KHAN · WEB DEVELOPER</span><span>LET'S BUILD SOMETHING GREAT</span></div>
        </div>
      </section>
    </main>
    <footer className="footer container"><a className="brand" href="#home">AK<span>.</span></a><p>Designed & built with care by Adnan Khan.</p><a href="#home" className="back-top">Back to top ↑</a></footer>
  </div>
}

createRoot(document.getElementById('root')).render(<App />)
