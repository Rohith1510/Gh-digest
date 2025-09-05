import xml2js from 'xml2js'
import { GitHubEvent } from './email'

export class GitHubService {
  static async fetchGitHubTimeline(): Promise<GitHubEvent[]> {
    // Try multiple sources for GitHub data
    const sources = [
      () => this.fetchFromGitHubAPI(),
      () => this.fetchFromGitHubExplore(),
      () => this.fetchTrendingRepositories(),
    ]

    for (const source of sources) {
      try {
        const events = await source()
        if (events && events.length > 0) {
          console.log('Successfully fetched GitHub events from source')
          return events
        }
      } catch (error) {
        console.log('Source failed, trying next...', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    console.log('All sources failed, returning mock data')
    return this.getMockEvents()
  }

  // Method 1: Try GitHub API v4 (public events)
  private static async fetchFromGitHubAPI(): Promise<GitHubEvent[]> {
    const response = await fetch('https://api.github.com/events/public', {
      headers: {
        'User-Agent': 'GitHub-Digest-App/1.0',
        'Accept': 'application/vnd.github.v3+json',
      },
    })

    if (!response.ok) {
      throw new Error(`GitHub API error: ${response.status}`)
    }

    const events = await response.json()
    
    return events.slice(0, 10).map((event: any) => ({
      title: this.formatEventTitle(event),
      author: event.actor?.login || 'Unknown',
      repository: event.repo?.name || 'Unknown Repository',
      timestamp: this.formatTimestamp(event.created_at),
      link: `https://github.com/${event.repo?.name}` || '#',
    }))
  }

  // Method 2: Try GitHub's trending/explore data
  private static async fetchFromGitHubExplore(): Promise<GitHubEvent[]> {
    const response = await fetch('https://api.github.com/search/repositories?q=created:>2024-01-01&sort=stars&order=desc&per_page=12', {
      headers: {
        'User-Agent': 'GitHub-Digest-App/1.0',
        'Accept': 'application/vnd.github.v3+json',
      },
    })

    if (!response.ok) {
      throw new Error(`GitHub Search API error: ${response.status}`)
    }

    const data = await response.json()
    
    return data.items.slice(0, 12).map((repo: any) => ({
      title: `⭐ Trending: ${repo.name} - ${repo.description?.substring(0, 100) || 'No description'}`,
      author: repo.owner?.login || 'Unknown',
      repository: repo.full_name || 'Unknown Repository',
      timestamp: this.formatTimestamp(repo.created_at),
      link: repo.html_url || '#',
    }))
  }

  // Method 3: Fetch trending repositories
  private static async fetchTrendingRepositories(): Promise<GitHubEvent[]> {
    const today = new Date()
    const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000)
    const dateQuery = weekAgo.toISOString().split('T')[0]

    const response = await fetch(`https://api.github.com/search/repositories?q=created:>${dateQuery}&sort=stars&order=desc&per_page=10`, {
      headers: {
        'User-Agent': 'GitHub-Digest-App/1.0',
        'Accept': 'application/vnd.github.v3+json',
      },
    })

    if (!response.ok) {
      throw new Error(`GitHub Trending API error: ${response.status}`)
    }

    const data = await response.json()
    
    return data.items.slice(0, 10).map((repo: any) => ({
      title: `🚀 New & Trending: ${repo.name}${repo.description ? ` - ${repo.description.substring(0, 80)}...` : ''}`,
      author: repo.owner?.login || 'Unknown',
      repository: repo.full_name || 'Unknown Repository',
      timestamp: this.formatTimestamp(repo.created_at),
      link: repo.html_url || '#',
    }))
  }

  private static formatEventTitle(event: any): string {
    const { type, payload } = event
    const repo = event.repo?.name || 'repository'
    
    switch (type) {
      case 'PushEvent':
        const commitCount = payload.commits?.length || 1
        return `📝 Pushed ${commitCount} commit${commitCount > 1 ? 's' : ''} to ${repo}`
      
      case 'CreateEvent':
        if (payload.ref_type === 'repository') {
          return `🆕 Created repository ${repo}`
        } else if (payload.ref_type === 'branch') {
          return `🌿 Created branch ${payload.ref} in ${repo}`
        } else if (payload.ref_type === 'tag') {
          return `🏷️ Created tag ${payload.ref} in ${repo}`
        }
        return `✨ Created ${payload.ref_type} in ${repo}`
      
      case 'DeleteEvent':
        return `🗑️ Deleted ${payload.ref_type} ${payload.ref} in ${repo}`
      
      case 'ForkEvent':
        return `🍴 Forked ${repo}`
      
      case 'IssuesEvent':
        return `🐛 ${payload.action} issue in ${repo}: ${payload.issue?.title?.substring(0, 50) || 'Issue'}`
      
      case 'PullRequestEvent':
        return `🔀 ${payload.action} pull request in ${repo}: ${payload.pull_request?.title?.substring(0, 50) || 'PR'}`
      
      case 'ReleaseEvent':
        return `🎉 Released ${payload.release?.tag_name || 'new version'} in ${repo}`
      
      case 'WatchEvent':
        return `⭐ Starred ${repo}`
      
      default:
        return `📊 ${type.replace('Event', '')} activity in ${repo}`
    }
  }

  private static formatTimestamp(timestamp: string): string {
    try {
      const date = new Date(timestamp)
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    } catch {
      return 'Unknown time'
    }
  }

  private static getMockEvents(): GitHubEvent[] {
    return [
      {
        title: 'Created new repository awesome-project',
        author: 'octocat',
        repository: 'octocat/awesome-project',
        timestamp: new Date().toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }),
        link: 'https://github.com/octocat/awesome-project',
      },
      {
        title: 'Released v2.0.0 of popular-library',
        author: 'developer',
        repository: 'developer/popular-library',
        timestamp: new Date(Date.now() - 3600000).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }),
        link: 'https://github.com/developer/popular-library/releases/tag/v2.0.0',
      },
      {
        title: 'Pushed to main branch in web-framework',
        author: 'contributor',
        repository: 'organization/web-framework',
        timestamp: new Date(Date.now() - 7200000).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }),
        link: 'https://github.com/organization/web-framework',
      },
    ]
  }
}
