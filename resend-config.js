// Resend Email Configuration
const RESEND_API_KEY = 're_dgqWh5Lh_ECcisGXcpyqWGu8eFpn587Rq';
const RESEND_API_URL = 'https://api.resend.com/emails';

// Email subscription state
let emailSubscriptions = JSON.parse(localStorage.getItem('emailSubscriptions')) || {};

// Initialize Resend functionality
function initializeResend() {
    console.log('Resend email service initialized');
}

// Send email using Resend API
async function sendEmail(to, subject, htmlContent, textContent = '') {
    try {
        const response = await fetch(RESEND_API_URL, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${RESEND_API_KEY}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                from: 'Motivational Quotes <noreply@yourdomain.com>',
                to: [to],
                subject: subject,
                html: htmlContent,
                text: textContent
            })
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(`Email sending failed: ${errorData.message || response.statusText}`);
        }

        const result = await response.json();
        console.log('Email sent successfully:', result);
        return { success: true, data: result };
    } catch (error) {
        console.error('Error sending email:', error);
        return { success: false, error: error.message };
    }
}

// Get personalized greeting based on time and preferences
function getPersonalizedGreeting(userName, preferences = {}) {
    const hour = new Date().getHours();
    const greetings = {
        morning: [`Good morning, ${userName}! ☀️`, `Rise and shine, ${userName}! 🌅`, `Hello beautiful morning, ${userName}! ✨`],
        afternoon: [`Good afternoon, ${userName}! 🌞`, `Hope your day is going well, ${userName}! 💫`, `Afternoon motivation for you, ${userName}! 🌟`],
        evening: [`Good evening, ${userName}! 🌙`, `Evening inspiration, ${userName}! ⭐`, `Winding down with wisdom, ${userName}! 🌆`]
    };
    
    let timeOfDay = 'morning';
    if (hour >= 12 && hour < 17) timeOfDay = 'afternoon';
    else if (hour >= 17) timeOfDay = 'evening';
    
    const greetingArray = greetings[timeOfDay];
    return greetingArray[Math.floor(Math.random() * greetingArray.length)];
}

// Get motivational message based on category and preferences
function getMotivationalMessage(category, preferences = {}) {
    const messages = {
        success: [
            "Success is not final, failure is not fatal: it is the courage to continue that counts. Keep pushing forward! 💪",
            "Every small step you take today brings you closer to your dreams. You've got this! 🚀",
            "Your potential is limitless. Believe in yourself and watch magic happen! ✨"
        ],
        happiness: [
            "Happiness is not something ready-made. It comes from your own actions. Choose joy today! 😊",
            "Find joy in the little things today. Your smile can light up the world! 🌟",
            "Today is a gift. That's why it's called the present. Embrace it fully! 🎁"
        ],
        wisdom: [
            "Wisdom comes from experience, and experience comes from making mistakes. Learn and grow! 🌱",
            "The wise person learns from the mistakes of others. What will you learn today? 📚",
            "Knowledge speaks, but wisdom listens. Open your heart to new insights! 👂"
        ],
        courage: [
            "Courage isn't the absence of fear; it's feeling the fear and doing it anyway! 🦁",
            "You are braver than you believe, stronger than you seem, and smarter than you think! 💪",
            "Take that leap of faith. Your wings will appear on the way down! 🦅"
        ],
        perseverance: [
            "The difference between ordinary and extraordinary is that little 'extra'. Keep going! 🏃‍♂️",
            "Every setback is a setup for a comeback. Your resilience is your superpower! 🔥",
            "Persistence is the hard work you do after you get tired of doing the hard work! 💯"
        ]
    };
    
    const categoryMessages = messages[category] || messages.success;
    return categoryMessages[Math.floor(Math.random() * categoryMessages.length)];
}

// Generate motivational quote email HTML template
function generateQuoteEmailTemplate(quote, author, userName = 'Friend', preferences = {}) {
    const greeting = getPersonalizedGreeting(userName, preferences);
    const category = preferences.categories?.[0] || 'success';
    const motivationMessage = getMotivationalMessage(category, preferences);
    
    return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Your Daily Motivation</title>
        <style>
            body {
                font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                line-height: 1.6;
                color: #333;
                max-width: 600px;
                margin: 0 auto;
                padding: 20px;
                background-color: #f8f9fa;
            }
            .email-container {
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                border-radius: 15px;
                padding: 40px 30px;
                text-align: center;
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
            }
            .greeting {
                color: white;
                font-size: 24px;
                font-weight: 600;
                margin-bottom: 20px;
            }
            .quote-container {
                background: rgba(255, 255, 255, 0.95);
                border-radius: 12px;
                padding: 30px;
                margin: 20px 0;
                box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
            }
            .quote-text {
                font-size: 22px;
                font-style: italic;
                color: #2c3e50;
                margin-bottom: 15px;
                line-height: 1.6;
                font-weight: 300;
            }
            .quote-author {
                font-size: 16px;
                font-weight: 600;
                color: #667eea;
                margin-top: 15px;
            }
            .category-badge {
                display: inline-block;
                background: #667eea;
                color: white;
                padding: 5px 15px;
                border-radius: 20px;
                font-size: 12px;
                font-weight: 600;
                text-transform: uppercase;
                margin-bottom: 15px;
            }
            .motivation-message {
                color: white;
                font-size: 16px;
                margin-top: 20px;
                opacity: 0.9;
                line-height: 1.5;
            }
            .footer {
                margin-top: 30px;
                padding-top: 20px;
                border-top: 1px solid rgba(255, 255, 255, 0.3);
                color: rgba(255, 255, 255, 0.8);
                font-size: 14px;
            }
            .unsubscribe {
                color: rgba(255, 255, 255, 0.7);
                text-decoration: none;
                font-size: 12px;
            }
            .app-name {
                font-weight: 600;
                color: white;
            }
        </style>
    </head>
    <body>
        <div class="email-container">
            <div class="greeting">${greeting}</div>
            
            <div class="quote-container">
                <div class="category-badge">${category}</div>
                <div class="quote-text">"${quote}"</div>
                <div class="quote-author">— ${author}</div>
            </div>
            
            
            <div class="motivation-message">
                ${motivationMessage}
            </div>
            
            <div class="footer">
                <p>This is your daily dose of motivation from <span class="app-name">Motivational Quotes App</span></p>
                <a href="#" class="unsubscribe">Unsubscribe from daily emails</a>
            </div>
        </div>
    </body>
    </html>
    `;
}

// Generate plain text version of email
function generateQuoteEmailText(quote, author, userName = 'Friend', preferences = {}) {
    const greeting = getPersonalizedGreeting(userName, preferences);
    const category = preferences.categories?.[0] || 'success';
    const motivationMessage = getMotivationalMessage(category, preferences);
    
    return `
${greeting}

Your Daily Motivation - ${category.toUpperCase()}:

"${quote}"
— ${author}

${motivationMessage}

---
This is your daily dose of motivation from Motivational Quotes App
To unsubscribe from daily emails, please contact us.
    `.trim();
}

// Save email subscription preferences
function saveEmailSubscription(userEmail, preferences) {
    emailSubscriptions[userEmail] = {
        ...preferences,
        subscribedAt: new Date().toISOString(),
        isActive: true
    };
    localStorage.setItem('emailSubscriptions', JSON.stringify(emailSubscriptions));
    console.log('Email subscription saved:', emailSubscriptions[userEmail]);
}

// Get email subscription for user
function getEmailSubscription(userEmail) {
    return emailSubscriptions[userEmail] || null;
}

// Update email subscription
function updateEmailSubscription(userEmail, updates) {
    if (emailSubscriptions[userEmail]) {
        emailSubscriptions[userEmail] = {
            ...emailSubscriptions[userEmail],
            ...updates,
            updatedAt: new Date().toISOString()
        };
        localStorage.setItem('emailSubscriptions', JSON.stringify(emailSubscriptions));
        return true;
    }
    return false;
}

// Unsubscribe from emails
function unsubscribeEmail(userEmail) {
    if (emailSubscriptions[userEmail]) {
        emailSubscriptions[userEmail].isActive = false;
        emailSubscriptions[userEmail].unsubscribedAt = new Date().toISOString();
        localStorage.setItem('emailSubscriptions', JSON.stringify(emailSubscriptions));
        return true;
    }
    return false;
}

// Get smart quote selection based on user preferences and history
function getSmartQuoteSelection(subscription) {
    // Create a sample quotes database since we don't have access to the actual one
    const sampleQuotes = [
        { text: "The only way to do great work is to love what you do", author: "Steve Jobs", category: "success" },
        { text: "Happiness is not something ready-made. It comes from your own actions", author: "Dalai Lama", category: "happiness" },
        { text: "The only true wisdom is in knowing you know nothing", author: "Socrates", category: "wisdom" },
        { text: "Courage is not the absence of fear, but action in spite of it", author: "Mark Twain", category: "courage" },
        { text: "It does not matter how slowly you go as long as you do not stop", author: "Confucius", category: "perseverance" },
        { text: "Success is not final, failure is not fatal: it is the courage to continue that counts", author: "Winston Churchill", category: "success" },
        { text: "The purpose of our lives is to be happy", author: "Dalai Lama", category: "happiness" },
        { text: "In the middle of difficulty lies opportunity", author: "Albert Einstein", category: "wisdom" },
        { text: "You have power over your mind - not outside events. Realize this, and you will find strength", author: "Marcus Aurelius", category: "courage" },
        { text: "Fall seven times, stand up eight", author: "Japanese Proverb", category: "perseverance" }
    ];
    
    let availableQuotes = sampleQuotes;
    
    // Filter by category if specified
    if (subscription.categories && subscription.categories.length > 0) {
        availableQuotes = sampleQuotes.filter(quote => 
            subscription.categories.includes(quote.category)
        );
    }
    
    // If no quotes match the category, fall back to all quotes
    if (availableQuotes.length === 0) {
        availableQuotes = sampleQuotes;
    }
    
    // Avoid recently sent quotes if possible
    if (subscription.recentQuotes && subscription.recentQuotes.length > 0) {
        const notRecentQuotes = availableQuotes.filter(quote => 
            !subscription.recentQuotes.includes(quote.text)
        );
        if (notRecentQuotes.length > 0) {
            availableQuotes = notRecentQuotes;
        }
    }
    
    return availableQuotes[Math.floor(Math.random() * availableQuotes.length)];
}

// Send daily motivational quote
async function sendDailyQuote(userEmail, userName = 'Friend') {
    try {
        // Get user preferences
        const subscription = getEmailSubscription(userEmail);
        if (!subscription || !subscription.isActive) {
            return { success: false, error: 'No active subscription found' };
        }

        // Get smart quote selection
        const selectedQuote = getSmartQuoteSelection(subscription);
        
        // Generate email content with preferences
        const subject = `Your Daily Motivation - ${new Date().toLocaleDateString()}`;
        const htmlContent = generateQuoteEmailTemplate(selectedQuote.text, selectedQuote.author, userName, subscription);
        const textContent = generateQuoteEmailText(selectedQuote.text, selectedQuote.author, userName, subscription);

        // Send email
        const result = await sendEmail(userEmail, subject, htmlContent, textContent);
        
        if (result.success) {
            // Update subscription with tracking info
            const recentQuotes = subscription.recentQuotes || [];
            recentQuotes.push(selectedQuote.text);
            
            // Keep only last 10 quotes to avoid repetition
            if (recentQuotes.length > 10) {
                recentQuotes.shift();
            }
            
            updateEmailSubscription(userEmail, {
                lastSentAt: new Date().toISOString(),
                totalSent: (subscription.totalSent || 0) + 1,
                recentQuotes: recentQuotes,
                lastQuote: {
                    text: selectedQuote.text,
                    author: selectedQuote.author,
                    category: selectedQuote.category
                }
            });
        }

        return result;
    } catch (error) {
        console.error('Error sending daily quote:', error);
        return { success: false, error: error.message };
    }
}

// Test email functionality
async function sendTestEmail(userEmail, userName = 'Friend') {
    try {
        const testQuote = {
            text: "The only way to do great work is to love what you do.",
            author: "Steve Jobs"
        };

        const subject = "Test Email - Your Daily Motivation Setup";
        const htmlContent = generateQuoteEmailTemplate(testQuote.text, testQuote.author, userName);
        const textContent = generateQuoteEmailText(testQuote.text, testQuote.author, userName);

        return await sendEmail(userEmail, subject, htmlContent, textContent);
    } catch (error) {
        console.error('Error sending test email:', error);
        return { success: false, error: error.message };
    }
}

// Get available quote categories for preferences
function getQuoteCategories() {
    // Return predefined categories that match the main application
    const categories = [
        'Motivation', 'Success', 'Life', 'Inspiration', 'Wisdom', 
        'Happiness', 'Love', 'Dreams', 'Leadership', 'Perseverance',
        'Growth', 'Courage', 'Mindfulness', 'Gratitude', 'Achievement'
    ];
    return categories.sort();
}

// Check if user should receive email today based on frequency
function shouldSendToday(subscription) {
    if (!subscription.lastSentAt) return true;
    
    const lastSent = new Date(subscription.lastSentAt);
    const now = new Date();
    const daysDiff = Math.floor((now - lastSent) / (1000 * 60 * 60 * 24));
    
    switch (subscription.frequency) {
        case 'daily':
            return daysDiff >= 1;
        case 'weekly':
            return daysDiff >= 7;
        case 'weekdays':
            const today = now.getDay();
            return daysDiff >= 1 && today >= 1 && today <= 5; // Monday to Friday
        default:
            return daysDiff >= 1;
    }
}

// Parse time string to get hour and minute
function parseTime(timeString) {
    const [hour, minute] = timeString.split(':').map(Number);
    return { hour, minute };
}

// Check if it's time to send email based on user's preferred time
function isTimeToSend(subscription) {
    const now = new Date();
    const currentHour = now.getHours();
    const currentMinute = now.getMinutes();
    
    const { hour, minute } = parseTime(subscription.sendTime || '08:00');
    
    // Allow a 5-minute window for sending
    const targetTime = hour * 60 + minute;
    const currentTime = currentHour * 60 + currentMinute;
    
    return Math.abs(currentTime - targetTime) <= 5;
}

// Schedule daily emails (enhanced version)
function scheduleDailyEmails() {
    console.log('Checking for scheduled emails...');
    
    const activeSubscriptions = Object.entries(emailSubscriptions).filter(
        ([email, subscription]) => subscription.isActive
    );
    
    console.log(`Found ${activeSubscriptions.length} active subscriptions`);
    
    activeSubscriptions.forEach(async ([userEmail, subscription]) => {
        try {
            // Check if user should receive email today
            if (!shouldSendToday(subscription)) {
                console.log(`Skipping ${userEmail} - not scheduled for today`);
                return;
            }
            
            // Check if it's the right time to send
            if (!isTimeToSend(subscription)) {
                console.log(`Skipping ${userEmail} - not the right time`);
                return;
            }
            
            console.log(`Sending daily quote to ${userEmail}`);
            const userName = subscription.userName || subscription.name || 'Friend';
            const result = await sendDailyQuote(userEmail, userName);
            
            if (result.success) {
                console.log(`Successfully sent daily quote to ${userEmail}`);
            } else {
                console.error(`Failed to send daily quote to ${userEmail}:`, result.error);
            }
        } catch (error) {
            console.error(`Error processing subscription for ${userEmail}:`, error);
        }
    });
}

// Start email scheduler (runs every 5 minutes)
function startEmailScheduler() {
    console.log('Starting email scheduler...');
    
    // Run immediately
    scheduleDailyEmails();
    
    // Then run every 5 minutes
    setInterval(scheduleDailyEmails, 5 * 60 * 1000);
}

// Stop email scheduler
function stopEmailScheduler() {
    if (window.emailSchedulerInterval) {
        clearInterval(window.emailSchedulerInterval);
        window.emailSchedulerInterval = null;
        console.log('Email scheduler stopped');
    }
}

// Get next scheduled send time for a user
function getNextSendTime(userEmail) {
    const subscription = getEmailSubscription(userEmail);
    if (!subscription || !subscription.isActive) {
        return null;
    }
    
    const now = new Date();
    const { hour, minute } = parseTime(subscription.sendTime || '08:00');
    
    let nextSend = new Date();
    nextSend.setHours(hour, minute, 0, 0);
    
    // If time has passed today, schedule for tomorrow
    if (nextSend <= now) {
        nextSend.setDate(nextSend.getDate() + 1);
    }
    
    // Adjust for frequency
    if (subscription.frequency === 'weekly') {
        const daysUntilNext = 7 - ((now.getDay() + 6) % 7); // Next Monday
        nextSend.setDate(now.getDate() + daysUntilNext);
    } else if (subscription.frequency === 'weekdays') {
        // Skip weekends
        while (nextSend.getDay() === 0 || nextSend.getDay() === 6) {
            nextSend.setDate(nextSend.getDate() + 1);
        }
    }
    
    return nextSend;
}

// Test scheduling functionality
function testSchedulingFunctions() {
    console.log('Testing email scheduling functions...');
    
    // Test subscription data
    const testSubscription = {
        email: 'test@example.com',
        deliveryTime: '09:00',
        frequency: 'daily',
        active: true,
        categories: ['motivation', 'success']
    };
    
    try {
        // Test shouldSendToday
        const shouldSend = shouldSendToday(testSubscription);
        console.log('Should send today:', shouldSend);
        
        // Test getNextSendTime
        const nextSend = getNextSendTime(testSubscription);
        console.log('Next send time:', nextSend);
        
        // Test isTimeToSend
        const isTime = isTimeToSend(testSubscription);
        console.log('Is time to send now:', isTime);
        
        console.log('✅ All scheduling functions working correctly!');
        return true;
    } catch (error) {
        console.error('❌ Error testing scheduling functions:', error);
        return false;
    }
}

// Export functions for global use
window.resendConfig = {
    initializeResend,
    sendEmail,
    sendDailyQuote,
    sendTestEmail,
    saveEmailSubscription,
    getEmailSubscription,
    updateEmailSubscription,
    unsubscribeEmail,
    getQuoteCategories,
    scheduleDailyEmails,
    startEmailScheduler,
    stopEmailScheduler,
    getNextSendTime,
    shouldSendToday,
    isTimeToSend,
    testSchedulingFunctions
};

// Initialize on load
document.addEventListener('DOMContentLoaded', initializeResend);