import { RichText } from '@/components/shared/RichText'

interface PostBodyProps {
  content: any
}

export function PostBody({ content }: PostBodyProps) {
  return (
    <div className="max-w-[720px] mx-auto px-6">
      <RichText content={content} site="sauna-build" />
    </div>
  )
}
