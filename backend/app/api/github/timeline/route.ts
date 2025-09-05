import { NextRequest, NextResponse } from 'next/server'
import { GitHubService } from '@/lib/github'

export async function GET(request: NextRequest) {
  try {
    const events = await GitHubService.fetchGitHubTimeline()
    
    return NextResponse.json({
      success: true,
      events,
      count: events.length,
      timestamp: new Date().toISOString()
    })
  } catch (error) {
    console.error('GitHub timeline API error:', error)
    return NextResponse.json(
      { success: false, message: 'Failed to fetch GitHub timeline' },
      { status: 500 }
    )
  }
}
