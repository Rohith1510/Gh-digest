import nodemailer from 'nodemailer'

export interface GitHubEvent {
  title: string
  author: string
  repository: string
  timestamp: string
  link: string
}

export class EmailService {
  private static transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  })

  static async sendWelcomeEmail(email: string): Promise<boolean> {
    try {
      const mailOptions = {
        from: process.env.EMAIL_USER,
        to: email,
        subject: '🎉 Welcome to GitHub Digest!',
        html: `
          <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
            <div style="text-align: center; margin-bottom: 30px;">
              <h1 style="color: #1a1a1a; font-size: 28px; font-weight: 600; margin: 0;">Vitraga (Task-GitHub Digest)</h1>
              <p style="color: #666; margin-top: 8px;">Stay updated with the latest from GitHub</p>
            </div>
            
            <div style="background: #f8f9fa; border-radius: 12px; padding: 24px; margin-bottom: 24px;">
              <h2 style="color: #1a1a1a; font-size: 20px; margin: 0 0 12px 0;">Welcome aboard! 🚀</h2>
              <p style="color: #444; line-height: 1.6; margin: 0;">
                Hi!!👋, this is Rohith. Thank you for subscribing to Task-GitHub Digest. You'll receive curated updates about the latest
                GitHub activity, including trending repositories, releases, and community highlights.
              </p>
            </div>
            
            <div style="text-align: center; margin: 24px 0;">
              <p style="color: #666; font-size: 14px;">
                You'll receive your first digest soon. In the meantime, explore what's trending on GitHub!
              </p>
            </div>
            
            <div style="border-top: 1px solid #eee; padding-top: 20px; text-align: center;">
              <p style="color: #999; font-size: 12px; margin: 0;">
                If you didn't sign up for this, you can safely ignore this email.
              </p>
            </div>
          </div>
        `,
      }

      await this.transporter.sendMail(mailOptions)
      return true
    } catch (error) {
      console.error('Error sending welcome email:', error)
      return false
    }
  }

  static async sendDigestEmail(email: string, events: GitHubEvent[]): Promise<boolean> {
    try {
      const eventItems = events.map(event => `
        <div style="background: white; border: 1px solid #eee; border-radius: 8px; padding: 16px; margin-bottom: 12px;">
          <h3 style="margin: 0 0 8px 0; font-size: 16px; color: #1a1a1a;">
            <a href="${event.link}" style="color: #0066cc; text-decoration: none;">${event.title}</a>
          </h3>
          <p style="margin: 0; color: #666; font-size: 14px;">
            by <strong>${event.author}</strong> in ${event.repository}
          </p>
          <p style="margin: 4px 0 0 0; color: #999; font-size: 12px;">${event.timestamp}</p>
        </div>
      `).join('')

      const mailOptions = {
        from: process.env.EMAIL_USER,
        to: email,
        subject: '📈 Your GitHub Digest is here!',
        html: `
          <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
            <div style="text-align: center; margin-bottom: 30px;">
              <h1 style="color: #1a1a1a; font-size: 28px; font-weight: 600; margin: 0;">GitHub Digest</h1>
              <p style="color: #666; margin-top: 8px;">Latest GitHub Activity</p>
            </div>
            
            <div style="margin-bottom: 24px;">
              <h2 style="color: #1a1a1a; font-size: 20px; margin: 0 0 16px 0;">Recent GitHub Events</h2>
              ${eventItems}
            </div>
            
            <div style="border-top: 1px solid #eee; padding-top: 20px; text-align: center;">
              <p style="color: #999; font-size: 12px; margin: 0;">
                Don't want these emails? <a href="#" style="color: #666;">Unsubscribe here</a>
              </p>
            </div>
          </div>
        `,
      }

      await this.transporter.sendMail(mailOptions)
      return true
    } catch (error) {
      console.error('Error sending digest email:', error)
      return false
    }
  }
}
