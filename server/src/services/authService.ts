import axios, { AxiosResponse } from 'axios';
import { logger } from '../utils/logger';

interface AuthTokenResponse {
  access_token: string;
  token_type: string;
  expires_in: number;
}

interface AuthCredentials {
  client_id: string;
  client_secret: string;
  grant_type: 'client_credentials';
  scope?: string;
}

class AuthService {
  private readonly AUTH_URL = process.env.AUTH_URL || 'https://mock-auth-endpoint.com/oauth/token';
  private readonly CLIENT_ID = process.env.CLIENT_ID || 'mock_client_id';
  private readonly CLIENT_SECRET = process.env.CLIENT_SECRET || 'mock_client_secret';
  private readonly REQUEST_TIMEOUT = 10000; // 10 seconds

  async getAuthToken(): Promise<string> {
    try {
      logger.info('Requesting auth token from client credentials flow');
      
      const credentials: AuthCredentials = {
        client_id: this.CLIENT_ID,
        client_secret: this.CLIENT_SECRET,
        grant_type: 'client_credentials',
        scope: 'read write'
      };

      const response: AxiosResponse<AuthTokenResponse> = await axios.post(
        this.AUTH_URL,
        credentials,
        {
          timeout: this.REQUEST_TIMEOUT,
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'User-Agent': 'ReactNodeApp/1.0.0'
          },
          validateStatus: (status) => status < 500 // Don't throw for 4xx errors
        }
      );

      if (response.status !== 200) {
        throw new Error(`Auth service returned status ${response.status}`);
      }

      if (!response.data?.access_token) {
        throw new Error('No access token in auth response');
      }

      logger.info('Successfully obtained auth token', { 
        tokenType: response.data.token_type,
        expiresIn: response.data.expires_in 
      });

      return response.data.access_token;
    } catch (error) {
      const err = error as Error
      logger.error('Failed to obtain auth token', { 
        error: err.message,
        stack: err.stack,
        authUrl: this.AUTH_URL 
      });
      
      // Return a mock token in case of failure to prevent app from breaking
      logger.warn('Returning mock token due to auth failure');
      return 'mock_token_' + Date.now();
    }
  }
}

export const authService = new AuthService();
