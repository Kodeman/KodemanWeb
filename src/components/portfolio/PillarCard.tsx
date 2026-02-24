interface PillarCardProps {
  number: string
  title: string
  text: string
}

export function PillarCard({ number, title, text }: PillarCardProps) {
  return (
    <div className="group bg-transparent border border-portfolio-border rounded-sm p-8 transition-all duration-300 hover:bg-white hover:border-l-4 hover:border-l-portfolio-accent hover:translate-x-1 hover:shadow-sm">
      <span className="block font-mono text-portfolio-accent text-[0.7rem] mb-4">
        {number}
      </span>
      <h3 className="font-instrument text-[1.6rem] tracking-[-0.01em] text-portfolio-text mb-3">
        {title}
      </h3>
      <p className="font-sans font-light text-portfolio-text-secondary text-[0.95rem] leading-[1.7]">
        {text}
      </p>
    </div>
  )
}
