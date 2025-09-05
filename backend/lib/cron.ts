import * as cron from 'node-cron'
import { DatabaseService } from './database'
import { EmailService } from './email'
import { GitHubService } from './github'

export class CronService {
  private static isInitialized = false

  static initialize() {
    if (this.isInitialized) {
      console.log('Cron service already initialized')
      return
    }

    // Run every day at 9 AM
    cron.schedule('0 9 * * *', async () => {
      console.log('Running daily GitHub digest cron job...')
      await this.sendDailyDigest()
    })

    // Run every Monday at 9 AM for weekly digest
    cron.schedule('0 9 * * 1', async () => {
      console.log('Running weekly GitHub digest cron job...')
      await this.sendWeeklyDigest()
    })

    this.isInitialized = true
    console.log('Cron service initialized successfully')
  }

  static async sendDailyDigest() {
    try {
      const subscribers = await DatabaseService.getActiveSubscribers()
      const events = await GitHubService.fetchGitHubTimeline()

      console.log(`Sending daily digest to ${subscribers.length} subscribers`)

      const emailPromises = subscribers.map(subscriber =>
        EmailService.sendDigestEmail(subscriber.email, events)
      )

      await Promise.all(emailPromises)
      console.log('Daily digest sent successfully')
    } catch (error) {
      console.error('Error sending daily digest:', error)
    }
  }

  static async sendWeeklyDigest() {
    try {
      const subscribers = await DatabaseService.getActiveSubscribers()
      const events = await GitHubService.fetchGitHubTimeline()

      console.log(`Sending weekly digest to ${subscribers.length} subscribers`)

      const emailPromises = subscribers.map(subscriber =>
        EmailService.sendDigestEmail(subscriber.email, events)
      )

      await Promise.all(emailPromises)
      console.log('Weekly digest sent successfully')
    } catch (error) {
      console.error('Error sending weekly digest:', error)
    }
  }

  // Manual trigger for testing
  static async triggerManualDigest() {
    console.log('Manually triggering digest...')
    await this.sendDailyDigest()
  }
}
