import { Container } from '@/components/layout/Container'
import { Heading } from '@/components/ui/Heading'
import { BodyText } from '@/components/ui/BodyText'
import { TextLink } from '@/components/ui/TextLink'

export default function NotFound() {
  return (
    <Container>
      <div style={{ paddingTop: '160px', paddingBottom: '160px' }}>
        <Heading size="lg">Page not found.</Heading>
        <div style={{ marginTop: '16px' }}>
          <BodyText size="md">
            The page you&rsquo;re looking for doesn&rsquo;t exist or has been moved.
          </BodyText>
        </div>
        <div style={{ marginTop: '32px' }}>
          <TextLink href="/" label="Back to home" variant="primary" />
        </div>
      </div>
    </Container>
  )
}
