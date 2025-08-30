import styled, { createGlobalStyle } from 'styled-components'

export const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html {
    font-size: 16px;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  body {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
      'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
    line-height: 1.5;
    color: ${props => props.theme.colors.secondary[800]};
    background-color: ${props => props.theme.colors.secondary[50]};
  }

  #root {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }

  a {
    color: ${props => props.theme.colors.primary[600]};
    text-decoration: none;
    transition: ${props => props.theme.transitions.default};

    &:hover {
      color: ${props => props.theme.colors.primary[700]};
      text-decoration: underline;
    }
  }

  button {
    font-family: inherit;
    cursor: pointer;
    border: none;
    outline: none;
    transition: ${props => props.theme.transitions.default};

    &:disabled {
      cursor: not-allowed;
      opacity: 0.6;
    }
  }

  input, textarea, select {
    font-family: inherit;
    outline: none;
    transition: ${props => props.theme.transitions.default};
  }

  /* Custom scrollbar */
  ::-webkit-scrollbar {
    width: 8px;
  }

  ::-webkit-scrollbar-track {
    background: ${props => props.theme.colors.secondary[100]};
  }

  ::-webkit-scrollbar-thumb {
    background: ${props => props.theme.colors.secondary[400]};
    border-radius: ${props => props.theme.borderRadius.full};
  }

  ::-webkit-scrollbar-thumb:hover {
    background: ${props => props.theme.colors.secondary[500]};
  }

  /* Loading animation */
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }

  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.5; }
  }

  @keyframes fadeIn {
    0% { opacity: 0; transform: translateY(10px); }
    100% { opacity: 1; transform: translateY(0); }
  }

  .loading-spinner {
    animation: spin 1s linear infinite;
  }

  .loading-pulse {
    animation: pulse 2s ease-in-out infinite;
  }

  .fade-in {
    animation: fadeIn 0.3s ease-out;
  }
`

export const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 ${props => props.theme.spacing.md};
  width: 100%;
`

export const FlexContainer = styled.div<{
  direction?: 'row' | 'column'
  justify?: 'flex-start' | 'center' | 'flex-end' | 'space-between' | 'space-around' | 'space-evenly'
  align?: 'flex-start' | 'center' | 'flex-end' | 'stretch'
  gap?: string
  wrap?: 'nowrap' | 'wrap' | 'wrap-reverse'
}>`
  display: flex;
  flex-direction: ${props => props.direction || 'row'};
  justify-content: ${props => props.justify || 'flex-start'};
  align-items: ${props => props.align || 'stretch'};
  gap: ${props => props.gap || '0'};
  flex-wrap: ${props => props.wrap || 'nowrap'};
`

export const Grid = styled.div<{
  columns?: number
  gap?: string
  minColumnWidth?: string
}>`
  display: grid;
  grid-template-columns: ${props => 
    props.columns 
      ? `repeat(${props.columns}, 1fr)` 
      : `repeat(auto-fit, minmax(${props.minColumnWidth || '250px'}, 1fr))`
  };
  gap: ${props => props.gap || props.theme.spacing.md};
`

export const Card = styled.div<{
  padding?: string
  shadow?: boolean
  border?: boolean
}>`
  background: ${props => props.theme.colors.white};
  border-radius: ${props => props.theme.borderRadius.lg};
  padding: ${props => props.padding || props.theme.spacing.lg};
  
  ${props => props.shadow && `
    box-shadow: ${props.theme.shadows.md};
  `}
  
  ${props => props.border && `
    border: 1px solid ${props.theme.colors.secondary[200]};
  `}
  
  transition: ${props => props.theme.transitions.default};
  
  &:hover {
    ${props => props.shadow && `
      box-shadow: ${props.theme.shadows.lg};
    `}
  }
`

export const Button = styled.button<{
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  fullWidth?: boolean
  loading?: boolean
}>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${props => props.theme.spacing.sm};
  border-radius: ${props => props.theme.borderRadius.md};
  font-weight: ${props => props.theme.fontWeights.medium};
  transition: ${props => props.theme.transitions.default};
  position: relative;
  
  ${props => {
    switch (props.size) {
      case 'sm':
        return `
          padding: ${props.theme.spacing.sm} ${props.theme.spacing.md};
          font-size: ${props.theme.fontSizes.sm};
          min-height: 32px;
        `
      case 'lg':
        return `
          padding: ${props.theme.spacing.lg} ${props.theme.spacing.xl};
          font-size: ${props.theme.fontSizes.lg};
          min-height: 48px;
        `
      default:
        return `
          padding: ${props.theme.spacing.md} ${props.theme.spacing.lg};
          font-size: ${props.theme.fontSizes.base};
          min-height: 40px;
        `
    }
  }}
  
  ${props => props.fullWidth && 'width: 100%;'}
  
  ${props => {
    switch (props.variant) {
      case 'secondary':
        return `
          background: ${props.theme.colors.secondary[600]};
          color: ${props.theme.colors.white};
          &:hover:not(:disabled) {
            background: ${props.theme.colors.secondary[700]};
          }
        `
      case 'outline':
        return `
          background: transparent;
          color: ${props.theme.colors.primary[600]};
          border: 1px solid ${props.theme.colors.primary[600]};
          &:hover:not(:disabled) {
            background: ${props.theme.colors.primary[50]};
          }
        `
      case 'ghost':
        return `
          background: transparent;
          color: ${props.theme.colors.primary[600]};
          &:hover:not(:disabled) {
            background: ${props.theme.colors.primary[50]};
          }
        `
      case 'danger':
        return `
          background: ${props.theme.colors.error[500]};
          color: ${props.theme.colors.white};
          &:hover:not(:disabled) {
            background: ${props.theme.colors.error[600]};
          }
        `
      default:
        return `
          background: ${props.theme.colors.primary[600]};
          color: ${props.theme.colors.white};
          &:hover:not(:disabled) {
            background: ${props.theme.colors.primary[700]};
          }
        `
    }
  }}
  
  ${props => props.loading && `
    &::after {
      content: '';
      position: absolute;
      width: 16px;
      height: 16px;
      border: 2px solid transparent;
      border-top: 2px solid currentColor;
      border-radius: 50%;
      animation: spin 1s linear infinite;
    }
    
    & > * {
      opacity: 0;
    }
  `}
`

export const Input = styled.input<{
  error?: boolean
  fullWidth?: boolean
}>`
  padding: ${props => props.theme.spacing.md};
  border: 1px solid ${props => props.error ? props.theme.colors.error[500] : props.theme.colors.secondary[300]};
  border-radius: ${props => props.theme.borderRadius.md};
  font-size: ${props => props.theme.fontSizes.base};
  background: ${props => props.theme.colors.white};
  color: ${props => props.theme.colors.secondary[800]};
  
  ${props => props.fullWidth && 'width: 100%;'}
  
  &:focus {
    border-color: ${props => props.error ? props.theme.colors.error[500] : props.theme.colors.primary[500]};
    box-shadow: 0 0 0 3px ${props => props.error ? props.theme.colors.error[100] : props.theme.colors.primary[100]};
  }
  
  &::placeholder {
    color: ${props => props.theme.colors.secondary[400]};
  }
`

export const Label = styled.label`
  display: block;
  font-size: ${props => props.theme.fontSizes.sm};
  font-weight: ${props => props.theme.fontWeights.medium};
  color: ${props => props.theme.colors.secondary[700]};
  margin-bottom: ${props => props.theme.spacing.sm};
`

export const ErrorMessage = styled.span`
  display: block;
  font-size: ${props => props.theme.fontSizes.sm};
  color: ${props => props.theme.colors.error[600]};
  margin-top: ${props => props.theme.spacing.sm};
`

export const LoadingSpinner = styled.div<{ size?: number }>`
  width: ${props => props.size || 24}px;
  height: ${props => props.size || 24}px;
  border: 2px solid ${props => props.theme.colors.secondary[200]};
  border-top: 2px solid ${props => props.theme.colors.primary[600]};
  border-radius: 50%;
  animation: spin 1s linear infinite;
`
