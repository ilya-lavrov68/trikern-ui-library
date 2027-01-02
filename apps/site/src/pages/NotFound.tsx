import { Link } from 'react-router-dom'
import { Container, buttonVariants } from '@trikern/react'

export function NotFound() {
  return (
    <Container size="lg" className="flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
      <p className="font-display text-6xl font-bold text-[color:var(--tk-text-primary)]">404</p>
      <h1 className="mt-4 font-display text-2xl font-semibold">Page not found</h1>
      <p className="mt-2 max-w-md text-[color:var(--tk-text-secondary)]">
        The page you are looking for doesn't exist or has been moved.
      </p>
      <div className="mt-6">
        <Link to="/" className={buttonVariants({ variant: 'primary', size: 'md' })}>
          Back to home
        </Link>
      </div>
    </Container>
  )
}
