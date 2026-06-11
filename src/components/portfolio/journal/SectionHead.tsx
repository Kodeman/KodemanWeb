interface SectionHeadProps {
  id: string
  title: string
  titleItalic?: string
  note?: string
}

export function SectionHead({ id, title, titleItalic, note }: SectionHeadProps) {
  return (
    <div className="flex items-baseline justify-between gap-6 mb-3">
      <div className="flex items-baseline gap-5 md:gap-7">
        <span className="font-mono text-xs tracking-[0.2em] text-journal-rubric">{id}</span>
        <h2 className="font-journal font-medium text-journal-ink text-[clamp(28px,4vw,44px)] leading-tight tracking-[-0.01em]">
          {title}
          {titleItalic ? (
            <>
              {' '}
              <em className="italic font-normal text-journal-rubric">{titleItalic}</em>
            </>
          ) : null}
        </h2>
      </div>
      {note ? (
        <span className="hidden md:inline font-mono text-[10px] tracking-[0.2em] uppercase text-journal-ink-faint">
          {note}
        </span>
      ) : null}
    </div>
  )
}
