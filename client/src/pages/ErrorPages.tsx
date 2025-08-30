import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Container, Card, FlexContainer, Button } from '@/styles/components'

interface ErrorPageProps {
  title?: string
  message?: string
  showRetry?: boolean
  onRetry?: () => void
}

const ErrorPage: React.FC<ErrorPageProps> = ({
  title = 'Something went wrong',
  message = 'An unexpected error occurred. Please try again.',
  showRetry = true,
  onRetry,
}) => {
  const navigate = useNavigate()

  const handleRetry = () => {
    if (onRetry) {
      onRetry()
    } else {
      window.location.reload()
    }
  }

  return (
    <Container>
      <FlexContainer
        direction="column"
        justify="center"
        align="center"
        style={{ minHeight: '100vh', padding: '2rem 0' }}
      >
        <Card shadow padding="2rem" style={{ width: '100%', maxWidth: '500px', textAlign: 'center' }}>
          <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>😞</div>
          
          <h1 style={{ 
            marginBottom: '1rem',
            color: '#dc2626',
            fontSize: '1.5rem',
            fontWeight: 'bold'
          }}>
            {title}
          </h1>
          
          <p style={{ 
            marginBottom: '2rem',
            color: '#6b7280',
            lineHeight: 1.6
          }}>
            {message}
          </p>
          
          <FlexContainer gap="1rem" justify="center">
            <Button
              variant="outline"
              onClick={() => navigate('/')}
            >
              Go Home
            </Button>
            {showRetry && (
              <Button onClick={handleRetry}>
                Try Again
              </Button>
            )}
          </FlexContainer>
        </Card>
      </FlexContainer>
    </Container>
  )
}

// Specific error page components
export const NotFoundPage: React.FC = () => (
  <ErrorPage
    title="Page Not Found"
    message="The page you're looking for doesn't exist or has been moved."
    showRetry={false}
  />
)

export const NotValidPage: React.FC = () => (
  <ErrorPage
    title="Not Valid"
    message="The requested resource is not valid or accessible."
  />
)

export const UnauthorizedPage: React.FC = () => (
  <ErrorPage
    title="Unauthorized"
    message="You don't have permission to access this resource."
  />
)

export const ServerErrorPage: React.FC = () => (
  <ErrorPage
    title="Server Error"
    message="The server encountered an error. Please try again later."
  />
)

export const NetworkErrorPage: React.FC = () => (
  <ErrorPage
    title="Network Error"
    message="Unable to connect to the server. Please check your internet connection."
  />
)

export const TimeoutErrorPage: React.FC = () => (
  <ErrorPage
    title="Request Timeout"
    message="The request took too long to complete. Please try again."
  />
)

export const MaintenancePage: React.FC = () => (
  <ErrorPage
    title="Under Maintenance"
    message="The application is currently under maintenance. Please check back later."
    showRetry={false}
  />
)

export default ErrorPage
