interface QuoteBlockProps {
  text: string
}

export function QuoteBlock({ text }: QuoteBlockProps) {
  return (
    <section className="bg-portfolio-dark py-[120px] px-6">
      <div className="max-w-3xl mx-auto text-center">
        <p className="font-instrument italic text-[1.5rem] sm:text-[1.8rem] text-portfolio-text-on-dark leading-relaxed">
          &ldquo;{text}&rdquo;
        </p>
        <div className="w-[40px] h-[2px] bg-portfolio-accent mx-auto mt-8" />
      </div>
    </section>
  )
}
