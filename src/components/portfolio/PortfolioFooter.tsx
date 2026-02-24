export function PortfolioFooter() {
  return (
    <footer className="bg-portfolio-dark py-12 px-6">
      <div className="max-w-[900px] mx-auto flex justify-between items-end">
        <div>
          <p className="font-instrument italic text-[1.3rem] text-portfolio-text-on-dark">
            One board at a time.
          </p>
          <p className="font-mono text-[0.62rem] text-portfolio-text-dimmed mt-2">
            &copy; 2026 Kody Kochaver
          </p>
        </div>
        <p className="font-mono text-[0.62rem] text-portfolio-text-dimmed">
          Built with intention
        </p>
      </div>
    </footer>
  )
}
