import React from 'react'
import { useApiDataStore } from '@/store'
import { Container, Card, Grid, FlexContainer } from '@/styles/components'

const LandingPage: React.FC = () => {
  const { users, settings, analytics, permissions } = useApiDataStore()

  return (
    <Container>
      <div style={{ padding: '2rem 0' }}>
        <h1 style={{ 
          textAlign: 'center', 
          marginBottom: '3rem',
          color: '#1f2937',
          fontSize: '2.5rem',
          fontWeight: 'bold'
        }}>
          Landing Page
        </h1>

        <Grid columns={2} gap="2rem">
          {/* Users Card */}
          <Card shadow padding="1.5rem">
            <h2 style={{ 
              marginBottom: '1rem',
              color: '#374151',
              fontSize: '1.25rem',
              fontWeight: '600'
            }}>
              Users Data
            </h2>
            {users.length > 0 ? (
              <div>
                {users.map(user => (
                  <div key={user.id} style={{ 
                    padding: '0.75rem',
                    marginBottom: '0.5rem',
                    backgroundColor: '#f9fafb',
                    borderRadius: '0.375rem',
                    border: '1px solid #e5e7eb'
                  }}>
                    <p style={{ margin: 0, fontWeight: '500' }}>{user.name}</p>
                    <p style={{ margin: 0, fontSize: '0.875rem', color: '#6b7280' }}>
                      {user.email}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ color: '#6b7280', fontStyle: 'italic' }}>No users data available</p>
            )}
          </Card>

          {/* Settings Card */}
          <Card shadow padding="1.5rem">
            <h2 style={{ 
              marginBottom: '1rem',
              color: '#374151',
              fontSize: '1.25rem',
              fontWeight: '600'
            }}>
              Settings
            </h2>
            {settings ? (
              <div>
                <p><strong>Theme:</strong> {settings.theme}</p>
                <p><strong>Notifications:</strong> {settings.notifications ? 'Enabled' : 'Disabled'}</p>
                <p><strong>Language:</strong> {settings.language}</p>
              </div>
            ) : (
              <p style={{ color: '#6b7280', fontStyle: 'italic' }}>No settings data available</p>
            )}
          </Card>

          {/* Analytics Card */}
          <Card shadow padding="1.5rem">
            <h2 style={{ 
              marginBottom: '1rem',
              color: '#374151',
              fontSize: '1.25rem',
              fontWeight: '600'
            }}>
              Analytics
            </h2>
            {analytics ? (
              <div>
                <FlexContainer justify="space-between" style={{ marginBottom: '0.5rem' }}>
                  <span>Page Views:</span>
                  <strong>{analytics.pageViews?.toLocaleString()}</strong>
                </FlexContainer>
                <FlexContainer justify="space-between" style={{ marginBottom: '0.5rem' }}>
                  <span>Users:</span>
                  <strong>{analytics.users?.toLocaleString()}</strong>
                </FlexContainer>
                <FlexContainer justify="space-between">
                  <span>Bounce Rate:</span>
                  <strong>{Math.round((analytics.bounceRate || 0) * 100)}%</strong>
                </FlexContainer>
              </div>
            ) : (
              <p style={{ color: '#6b7280', fontStyle: 'italic' }}>No analytics data available</p>
            )}
          </Card>

          {/* Permissions Card */}
          <Card shadow padding="1.5rem">
            <h2 style={{ 
              marginBottom: '1rem',
              color: '#374151',
              fontSize: '1.25rem',
              fontWeight: '600'
            }}>
              Permissions
            </h2>
            {permissions ? (
              <div>
                <FlexContainer justify="space-between" style={{ marginBottom: '0.5rem' }}>
                  <span>Can Edit:</span>
                  <span style={{ 
                    color: permissions.canEdit ? '#059669' : '#dc2626',
                    fontWeight: '500'
                  }}>
                    {permissions.canEdit ? '✓ Yes' : '✗ No'}
                  </span>
                </FlexContainer>
                <FlexContainer justify="space-between" style={{ marginBottom: '0.5rem' }}>
                  <span>Can Delete:</span>
                  <span style={{ 
                    color: permissions.canDelete ? '#059669' : '#dc2626',
                    fontWeight: '500'
                  }}>
                    {permissions.canDelete ? '✓ Yes' : '✗ No'}
                  </span>
                </FlexContainer>
                <FlexContainer justify="space-between">
                  <span>Can Create:</span>
                  <span style={{ 
                    color: permissions.canCreate ? '#059669' : '#dc2626',
                    fontWeight: '500'
                  }}>
                    {permissions.canCreate ? '✓ Yes' : '✗ No'}
                  </span>
                </FlexContainer>
              </div>
            ) : (
              <p style={{ color: '#6b7280', fontStyle: 'italic' }}>No permissions data available</p>
            )}
          </Card>
        </Grid>

        {/* Sample HTML Elements */}
        <div style={{ marginTop: '3rem' }}>
          <h2 style={{ 
            marginBottom: '1.5rem',
            color: '#374151',
            fontSize: '1.5rem',
            fontWeight: '600'
          }}>
            Sample HTML Elements
          </h2>
          
          <Grid columns={3} gap="1rem">
            <Card border padding="1rem">
              <h3 style={{ margin: '0 0 0.5rem 0', color: '#4f46e5' }}>Sample List</h3>
              <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
                <li>First item</li>
                <li>Second item</li>
                <li>Third item</li>
              </ul>
            </Card>

            <Card border padding="1rem">
              <h3 style={{ margin: '0 0 0.5rem 0', color: '#059669' }}>Sample Table</h3>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr>
                    <th style={{ textAlign: 'left', padding: '0.25rem', borderBottom: '1px solid #e5e7eb' }}>
                      Name
                    </th>
                    <th style={{ textAlign: 'left', padding: '0.25rem', borderBottom: '1px solid #e5e7eb' }}>
                      Value
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={{ padding: '0.25rem' }}>Row 1</td>
                    <td style={{ padding: '0.25rem' }}>Data 1</td>
                  </tr>
                  <tr>
                    <td style={{ padding: '0.25rem' }}>Row 2</td>
                    <td style={{ padding: '0.25rem' }}>Data 2</td>
                  </tr>
                </tbody>
              </table>
            </Card>

            <Card border padding="1rem">
              <h3 style={{ margin: '0 0 0.5rem 0', color: '#dc2626' }}>Sample Form</h3>
              <form style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <input 
                  type="text" 
                  placeholder="Sample input"
                  style={{
                    padding: '0.5rem',
                    border: '1px solid #d1d5db',
                    borderRadius: '0.25rem'
                  }}
                />
                <button 
                  type="button"
                  style={{
                    padding: '0.5rem',
                    backgroundColor: '#3b82f6',
                    color: 'white',
                    border: 'none',
                    borderRadius: '0.25rem',
                    cursor: 'pointer'
                  }}
                >
                  Sample Button
                </button>
              </form>
            </Card>
          </Grid>
        </div>
      </div>
    </Container>
  )
}

export default LandingPage
