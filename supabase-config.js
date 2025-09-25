// Supabase Configuration
const SUPABASE_URL = 'https://ppwcgtdwycabasqnvagj.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBwd2NndGR3eWNhYmFzcW52YWdqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg3NDgyOTAsImV4cCI6MjA3NDMyNDI5MH0.9HeTpxnR9swCksQXfETW7Rd0LduHs92cJxYIY3PkfJU';

// Initialize Supabase client
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Authentication state management
let currentUser = null;
let authStateListeners = [];

// Authentication functions
const auth = {
    // Get current user
    getCurrentUser: () => currentUser,
    
    // Check if user is authenticated
    isAuthenticated: () => !!currentUser,
    
    // Sign up new user
    signUp: async (email, password, userData = {}) => {
        try {
            const { data, error } = await supabaseClient.auth.signUp({
                email,
                password,
                options: {
                    data: userData
                }
            });
            
            if (error) throw error;
            
            if (data.user) {
                currentUser = data.user;
                notifyAuthStateChange();
            }
            
            return { success: true, user: data.user, session: data.session };
        } catch (error) {
            console.error('Sign up error:', error);
            return { success: false, error: error.message };
        }
    },
    
    // Sign in user
    signIn: async (email, password) => {
        try {
            const { data, error } = await supabaseClient.auth.signInWithPassword({
                email,
                password
            });
            
            if (error) throw error;
            
            if (data.user) {
                currentUser = data.user;
                notifyAuthStateChange();
            }
            
            return { success: true, user: data.user, session: data.session };
        } catch (error) {
            console.error('Sign in error:', error);
            return { success: false, error: error.message };
        }
    },
    
    // Sign out user
    signOut: async () => {
        try {
            const { error } = await supabaseClient.auth.signOut();
            
            if (error) throw error;
            
            currentUser = null;
            notifyAuthStateChange();
            
            return { success: true };
        } catch (error) {
            console.error('Sign out error:', error);
            return { success: false, error: error.message };
        }
    },
    
    // Reset password
    resetPassword: async (email) => {
        try {
            const { error } = await supabaseClient.auth.resetPasswordForEmail(email, {
                redirectTo: `${window.location.origin}/reset-password.html`
            });
            
            if (error) throw error;
            
            return { success: true };
        } catch (error) {
            console.error('Reset password error:', error);
            return { success: false, error: error.message };
        }
    },
    
    // Update user profile
    updateProfile: async (updates) => {
        try {
            const { data, error } = await supabaseClient.auth.updateUser({
                data: updates
            });
            
            if (error) throw error;
            
            if (data.user) {
                currentUser = data.user;
                notifyAuthStateChange();
            }
            
            return { success: true, user: data.user };
        } catch (error) {
            console.error('Update profile error:', error);
            return { success: false, error: error.message };
        }
    },
    
    // Add auth state listener
    onAuthStateChange: (callback) => {
        authStateListeners.push(callback);
        
        // Return unsubscribe function
        return () => {
            const index = authStateListeners.indexOf(callback);
            if (index > -1) {
                authStateListeners.splice(index, 1);
            }
        };
    }
};

// Notify all listeners of auth state changes
function notifyAuthStateChange() {
    authStateListeners.forEach(callback => {
        try {
            callback(currentUser);
        } catch (error) {
            console.error('Auth state listener error:', error);
        }
    });
}

// Initialize authentication state
async function initializeAuth() {
    try {
        const { data: { session } } = await supabaseClient.auth.getSession();
        
        if (session?.user) {
            currentUser = session.user;
            notifyAuthStateChange();
        }
        
        // Listen for auth changes
        supabaseClient.auth.onAuthStateChange((event, session) => {
            console.log('Auth state changed:', event, session);
            
            if (session?.user) {
                currentUser = session.user;
            } else {
                currentUser = null;
            }
            
            notifyAuthStateChange();
            
            // Handle different auth events
            switch (event) {
                case 'SIGNED_IN':
                    console.log('User signed in:', currentUser);
                    break;
                case 'SIGNED_OUT':
                    console.log('User signed out');
                    break;
                case 'TOKEN_REFRESHED':
                    console.log('Token refreshed');
                    break;
                case 'USER_UPDATED':
                    console.log('User updated:', currentUser);
                    break;
            }
        });
        
    } catch (error) {
        console.error('Auth initialization error:', error);
    }
}

// Initialize auth when script loads
document.addEventListener('DOMContentLoaded', initializeAuth);

// User preferences management
const userPreferences = {
    // Save user preferences
    savePreferences: async (preferences) => {
        try {
            if (!currentUser) {
                // Store in localStorage for non-authenticated users
                localStorage.setItem('userPreferences', JSON.stringify(preferences));
                return { success: true };
            }
            
            // Store in Supabase for authenticated users
            const { data, error } = await supabaseClient
                .from('user_preferences')
                .upsert({
                    user_id: currentUser.id,
                    preferences: preferences,
                    updated_at: new Date().toISOString()
                });
            
            if (error) throw error;
            
            // Also store in localStorage as backup
            localStorage.setItem('userPreferences', JSON.stringify(preferences));
            
            return { success: true, data };
        } catch (error) {
            console.error('Error saving preferences:', error);
            return { success: false, error: error.message };
        }
    },
    
    // Get user preferences
    getPreferences: async () => {
        try {
            if (!currentUser) {
                // Get from localStorage for non-authenticated users
                const stored = localStorage.getItem('userPreferences');
                return stored ? JSON.parse(stored) : null;
            }
            
            // Get from Supabase for authenticated users
            const { data, error } = await supabaseClient
                .from('user_preferences')
                .select('preferences')
                .eq('user_id', currentUser.id)
                .single();
            
            if (error && error.code !== 'PGRST116') { // PGRST116 = no rows returned
                throw error;
            }
            
            // Fallback to localStorage if no data in Supabase
            if (!data) {
                const stored = localStorage.getItem('userPreferences');
                return stored ? JSON.parse(stored) : null;
            }
            
            return data.preferences;
        } catch (error) {
            console.error('Error getting preferences:', error);
            // Fallback to localStorage
            const stored = localStorage.getItem('userPreferences');
            return stored ? JSON.parse(stored) : null;
        }
    },
    
    // Update specific preference
    updatePreference: async (key, value) => {
        try {
            const currentPrefs = await userPreferences.getPreferences() || {};
            currentPrefs[key] = value;
            return await userPreferences.savePreferences(currentPrefs);
        } catch (error) {
            console.error('Error updating preference:', error);
            return { success: false, error: error.message };
        }
    },
    
    // Get specific preference
    getPreference: async (key, defaultValue = null) => {
        try {
            const preferences = await userPreferences.getPreferences();
            return preferences ? (preferences[key] || defaultValue) : defaultValue;
        } catch (error) {
            console.error('Error getting preference:', error);
            return defaultValue;
        }
    },
    
    // Clear all preferences
    clearPreferences: async () => {
        try {
            if (currentUser) {
                const { error } = await supabaseClient
                    .from('user_preferences')
                    .delete()
                    .eq('user_id', currentUser.id);
                
                if (error) throw error;
            }
            
            localStorage.removeItem('userPreferences');
            return { success: true };
        } catch (error) {
            console.error('Error clearing preferences:', error);
            return { success: false, error: error.message };
        }
    }
};

// Export for global use
window.auth = auth;
window.supabaseClient = supabaseClient;
window.userPreferences = userPreferences;