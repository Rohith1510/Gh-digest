import { NextRequest, NextResponse } from 'next/server'
import { GitHubService } from '@/lib/github'
import { EmailService } from '@/lib/email'

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json()

    if (!email) {
      return NextResponse.json(
        { success: false, message: 'Email is required' },
        { status: 400 }
      )
    }

    // Fetch latest GitHub events
    console.log('Fetching GitHub events...')
    const events = await GitHubService.fetchGitHubTimeline()
    
    if (!events || events.length === 0) {
      return NextResponse.json(
        { success: false, message: 'No GitHub events found' },
        { status: 500 }
      )
    }

    // Send digest email
    console.log(`Sending digest to ${email} with ${events.length} events`)
    const emailSent = await EmailService.sendDigestEmail(email, events)

    if (emailSent) {
      return NextResponse.json({
        success: true,
        message: `Digest sent successfully to ${email}`,
        eventsCount: events.length,
        events: events.slice(0, 3) // Return first 3 events for preview
      })
    } else {
      return NextResponse.json(
        { success: false, message: 'Failed to send email' },
        { status: 500 }
      )
    }

  } catch (error) {
    console.error('Test digest error:', error)
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function GET() {
  return NextResponse.json({
    success: true,
    message: 'Test digest endpoint',
    usage: 'POST with {"email": "your@email.com"} to send a test digest'
  })
}
