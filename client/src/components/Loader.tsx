import React from 'react'
import { LoadingSpinner, FlexContainer } from '@/styles/components'

interface LoaderProps {
  size?: number
  message?: string
  fullScreen?: boolean
}

const Loader: React.FC<LoaderProps> = ({ 
  size = 48, 
  message = 'Loading...', 
  fullScreen = false 
}) => {
  const containerStyle = fullScreen 
    ? {
        position: 'fixed' as const,
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        zIndex: 9999,
      }
    : {}

  return (
    <FlexContainer
      direction="column"
      justify="center"
      align="center"
      gap="1rem"
      style={{
        padding: '2rem',
        minHeight: fullScreen ? '100vh' : '200px',
        ...containerStyle,
      }}
    >
      <LoadingSpinner size={size} />
      {message && (
        <p style={{ 
          fontSize: '14px', 
          color: '#666',
          textAlign: 'center',
          margin: 0 
        }}>
          {message}
        </p>
      )}
    </FlexContainer>
  )
}

export default Loader
