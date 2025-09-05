import { NextRequest, NextResponse } from 'next/server'
import { CronService } from '@/lib/cron'

export async function POST(request: NextRequest) {
  try {
    const { action } = await request.json()

    switch (action) {
      case 'trigger_daily':
        await CronService.triggerManualDigest()
        return NextResponse.json({ 
          success: true, 
          message: 'Daily digest triggered successfully' 
        })
      
      case 'trigger_weekly':
        await CronService.sendWeeklyDigest()
        return NextResponse.json({ 
          success: true, 
          message: 'Weekly digest triggered successfully' 
        })
      
      default:
        return NextResponse.json(
          { success: false, message: 'Invalid action' },
          { status: 400 }
        )
    }
  } catch (error) {
    console.error('Digest API error:', error)
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function GET() {
  return NextResponse.json({
    success: true,
    message: 'Digest service is running',
    endpoints: {
      'POST /api/digest': 'Trigger digest manually',
      actions: ['trigger_daily', 'trigger_weekly']
    }
  })
}
