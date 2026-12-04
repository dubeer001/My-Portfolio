export default function Footer() {
  return (
    <footer className="border-t py-10">
      <div className="wrap flex flex-col gap-4 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Dubeer ul Hassan. All rights reserved.</p>
        <div className="flex gap-6">
          <a className="hover:text-primary" href="https://github.com/dubeer001" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a className="hover:text-primary" href="https://www.linkedin.com/in/dubeer-ul-hassan-55887a226/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a className="hover:text-primary" href="#home">Back to top ↑</a>
        </div>
      </div>
    </footer>
  )
}
