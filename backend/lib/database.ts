import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

export const supabase = createClient(supabaseUrl, supabaseServiceKey)

export interface Subscriber {
  id?: number
  email: string
  created_at?: string
  is_active?: boolean
}

export class DatabaseService {
  static async addSubscriber(email: string): Promise<{ success: boolean; message: string }> {
    try {
      const { data, error } = await supabase
        .from('subscribers')
        .insert([{ email, is_active: true }])
        .select()

      if (error) {
        if (error.code === '23505') { // Unique constraint violation
          return { success: false, message: 'Email already subscribed' }
        }
        throw error
      }

      return { success: true, message: 'Successfully subscribed!' }
    } catch (error) {
      console.error('Database error:', error)
      return { success: false, message: 'Failed to subscribe. Please try again.' }
    }
  }

  static async getActiveSubscribers(): Promise<Subscriber[]> {
    try {
      const { data, error } = await supabase
        .from('subscribers')
        .select('*')
        .eq('is_active', true)

      if (error) throw error
      return data || []
    } catch (error) {
      console.error('Error fetching subscribers:', error)
      return []
    }
  }

  static async unsubscribe(email: string): Promise<{ success: boolean; message: string }> {
    try {
      const { error } = await supabase
        .from('subscribers')
        .update({ is_active: false })
        .eq('email', email)

      if (error) throw error
      return { success: true, message: 'Successfully unsubscribed!' }
    } catch (error) {
      console.error('Unsubscribe error:', error)
      return { success: false, message: 'Failed to unsubscribe. Please try again.' }
    }
  }
}
