import {OAuth2Client} from 'google-auth-library'

export interface GoogleUserProfile {
  googleId: string;
  email: string;
  name: string;
  avatar?: string;
}

export class GoogleAuthService {
  private client: OAuth2Client
  private clientId: string

  constructor() {
    this.clientId = process.env.GOOGLE_CLIENT_ID || ''
    if (!this.clientId) {
      throw new Error('GOOGLE_CLIENT_ID не задан')
    }
    this.client = new OAuth2Client(this.clientId, process.env.GOOGLE_CLIENT_SECRET)
  }

  async verifyToken(idToken: string): Promise<GoogleUserProfile> {
    const ticket = await this.client.verifyIdToken({
      idToken,
      audience: this.clientId,
    })

    const payload = ticket.getPayload()
    if (!payload || !payload.email) {
      throw new Error('Недействительный токен Google или отсутствует email')
    }

    return {
      googleId: payload.sub,
      email: payload.email,
      name: payload.name || payload.email.split('@')[0],
      //avatar: payload.picture,
    }
  }
}
