import { NextRequest, NextResponse } from 'next/server'
import { DatabaseService } from '@/lib/database'
import { EmailService } from '@/lib/email'
import { GitHubService } from '@/lib/github'

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json()

    if (!email) {
      return NextResponse.json(
        { success: false, message: 'Email is required' },
        { status: 400 }
      )
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, message: 'Invalid email format' },
        { status: 400 }
      )
    }

    // Add subscriber to database
    const result = await DatabaseService.addSubscriber(email)

    if (result.success) {
      console.log(`New subscriber: ${email}`)
      
      // Send welcome email
      console.log('Sending welcome email...')
      const welcomeSent = await EmailService.sendWelcomeEmail(email)
      
      // Fetch latest GitHub events and send digest
      console.log('Fetching GitHub events for new subscriber...')
      try {
        const events = await GitHubService.fetchGitHubTimeline()
        if (events && events.length > 0) {
          console.log(`Sending initial digest with ${events.length} events...`)
          const digestSent = await EmailService.sendDigestEmail(email, events)
          
          if (digestSent) {
            console.log('Initial digest sent successfully!')
          } else {
            console.log('Failed to send initial digest')
          }
        }
      } catch (error) {
        console.error('Error sending initial digest:', error)
        // Don't fail the signup if digest fails
      }
      
      return NextResponse.json({
        success: true,
        message: result.message + ' Welcome email and GitHub digest sent!',
        welcomeEmailSent: welcomeSent
      })
    }

    // If signup failed, return the error
    return NextResponse.json(result)
  } catch (error) {
    console.error('Subscribe API error:', error)
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function GET() {
  try {
    const subscribers = await DatabaseService.getActiveSubscribers()
    return NextResponse.json({ 
      success: true, 
      count: subscribers.length,
      subscribers: subscribers.map(s => ({ email: s.email, created_at: s.created_at }))
    })
  } catch (error) {
    console.error('Get subscribers API error:', error)
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    )
  }
}
