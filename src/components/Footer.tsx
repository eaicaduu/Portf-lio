export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-row">
        <span>© {new Date().getFullYear()} Carlos Gregorio</span>
        <span className="footer-tech">React + TypeScript</span>
      </div>
    </footer>
  )
}
