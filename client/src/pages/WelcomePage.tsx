import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useFormSubmitMutation } from '@/hooks/useQueries'
import { useFormStore } from '@/store'
import { validation } from '@/utils/helpers'
import { Container, Card, FlexContainer, Button, Input, Label, ErrorMessage } from '@/styles/components'

const WelcomePage: React.FC = () => {
  const navigate = useNavigate()
  const [firstInput, setFirstInput] = useState('')
  const [secondInput, setSecondInput] = useState('')
  const [errors, setErrors] = useState<{ firstInput?: string; secondInput?: string }>({})
  
  const { setFormData, setSubmitting, isSubmitting } = useFormStore()
  const formSubmitMutation = useFormSubmitMutation()

  const validateForm = () => {
    const newErrors: { firstInput?: string; secondInput?: string } = {}
    
    const firstInputError = validation.validateFirstInput(firstInput)
    if (firstInputError) {
      newErrors.firstInput = firstInputError
    }
    
    const secondInputError = validation.validateSecondInput(secondInput)
    if (secondInputError) {
      newErrors.secondInput = secondInputError
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    try {
      setSubmitting(true)
      
      const formData = {
        firstInput,
        secondInput,
        timestamp: new Date().toISOString(),
      }
      
      setFormData(formData)
      
      await formSubmitMutation.mutateAsync(formData)
      
      // Navigate to landing page on success
      navigate('/landing')
    } catch (error) {
      console.error('Form submission failed:', error)
    } finally {
      setSubmitting(false)
    }
  }

  const handleCancel = () => {
    setFirstInput('')
    setSecondInput('')
    setErrors({})
    // You could navigate somewhere else or show a confirmation
  }

  return (
    <Container>
      <FlexContainer
        direction="column"
        justify="center"
        align="center"
        style={{ minHeight: '100vh', padding: '2rem 0' }}
      >
        <Card shadow padding="2rem" style={{ width: '100%', maxWidth: '400px' }}>
          <h1 style={{ 
            textAlign: 'center', 
            marginBottom: '2rem',
            color: '#1f2937',
            fontSize: '2rem',
            fontWeight: 'bold'
          }}>
            Welcome
          </h1>
          
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '1.5rem' }}>
              <Label htmlFor="firstInput">
                First Input (4 digits max)
              </Label>
              <Input
                id="firstInput"
                type="text"
                value={firstInput}
                onChange={(e) => setFirstInput(e.target.value)}
                placeholder="Enter numbers only"
                error={!!errors.firstInput}
                fullWidth
                maxLength={4}
              />
              {errors.firstInput && (
                <ErrorMessage>{errors.firstInput}</ErrorMessage>
              )}
            </div>

            <div style={{ marginBottom: '2rem' }}>
              <Label htmlFor="secondInput">
                Second Input (11 digits max)
              </Label>
              <Input
                id="secondInput"
                type="text"
                value={secondInput}
                onChange={(e) => setSecondInput(e.target.value)}
                placeholder="Enter numbers only"
                error={!!errors.secondInput}
                fullWidth
                maxLength={11}
              />
              {errors.secondInput && (
                <ErrorMessage>{errors.secondInput}</ErrorMessage>
              )}
            </div>

            <FlexContainer gap="1rem">
              <Button
                type="button"
                variant="outline"
                fullWidth
                onClick={handleCancel}
                disabled={isSubmitting}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                fullWidth
                loading={isSubmitting}
                disabled={isSubmitting}
              >
                Continue
              </Button>
            </FlexContainer>
          </form>
        </Card>
      </FlexContainer>
    </Container>
  )
}

export default WelcomePage
