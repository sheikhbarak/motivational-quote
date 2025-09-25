// Books Database for Motivational Quote Library
const booksDatabase = [
    // Personal Development
    {
        id: 1,
        title: "Atomic Habits",
        author: "James Clear",
        category: "personal-development",
        description: "An Easy & Proven Way to Build Good Habits & Break Bad Ones",
        rating: 4.8,
        pages: 320,
        year: 2018,
        tags: ["habits", "productivity", "self-improvement", "behavior"],
        summary: "Transform your life through the compound effect of tiny changes. Clear provides a proven framework for improving every day.",
        amazonLink: "https://amazon.com/dp/0735211299",
        image: "https://images-na.ssl-images-amazon.com/images/I/51Tlm0GZTXL._SX329_BO1,204,203,200_.jpg"
    },
    {
        id: 2,
        title: "The 7 Habits of Highly Effective People",
        author: "Stephen R. Covey",
        category: "personal-development",
        description: "Powerful Lessons in Personal Change",
        rating: 4.7,
        pages: 432,
        year: 1989,
        tags: ["effectiveness", "leadership", "character", "principles"],
        summary: "A holistic approach to personal and professional effectiveness based on timeless principles.",
        amazonLink: "https://amazon.com/dp/1982137134",
        image: "https://images-na.ssl-images-amazon.com/images/I/51S35Y9XOQL._SX329_BO1,204,203,200_.jpg"
    },
    {
        id: 3,
        title: "Think and Grow Rich",
        author: "Napoleon Hill",
        category: "success",
        description: "The Landmark Bestseller Now Revised and Updated",
        rating: 4.6,
        pages: 320,
        year: 1937,
        tags: ["wealth", "success", "mindset", "achievement"],
        summary: "The classic guide to achieving wealth and success through the power of thought and persistence.",
        amazonLink: "https://amazon.com/dp/1585424331",
        image: "https://images-na.ssl-images-amazon.com/images/I/51X7dEUFgoL._SX329_BO1,204,203,200_.jpg"
    },
    
    // Mindset & Psychology
    {
        id: 4,
        title: "Mindset: The New Psychology of Success",
        author: "Carol S. Dweck",
        category: "mindset",
        description: "How We Can Learn to Fulfill Our Potential",
        rating: 4.5,
        pages: 320,
        year: 2006,
        tags: ["growth-mindset", "psychology", "learning", "potential"],
        summary: "Discover how your mindset determines your success and learn to develop a growth mindset.",
        amazonLink: "https://amazon.com/dp/0345472322",
        image: "https://images-na.ssl-images-amazon.com/images/I/41r4rQkN5OL._SX329_BO1,204,203,200_.jpg"
    },
    {
        id: 5,
        title: "The Power of Now",
        author: "Eckhart Tolle",
        category: "mindfulness",
        description: "A Guide to Spiritual Enlightenment",
        rating: 4.4,
        pages: 236,
        year: 1997,
        tags: ["mindfulness", "presence", "spirituality", "consciousness"],
        summary: "Learn to live in the present moment and find peace through mindful awareness.",
        amazonLink: "https://amazon.com/dp/1577314808",
        image: "https://images-na.ssl-images-amazon.com/images/I/41VdOhXdNbL._SX329_BO1,204,203,200_.jpg"
    },
    
    // Leadership & Business
    {
        id: 6,
        title: "Good to Great",
        author: "Jim Collins",
        category: "leadership",
        description: "Why Some Companies Make the Leap... and Others Don't",
        rating: 4.6,
        pages: 320,
        year: 2001,
        tags: ["leadership", "business", "excellence", "transformation"],
        summary: "Discover what separates good companies from great ones through rigorous research and analysis.",
        amazonLink: "https://amazon.com/dp/0066620996",
        image: "https://images-na.ssl-images-amazon.com/images/I/51OgxGGqNYL._SX329_BO1,204,203,200_.jpg"
    },
    {
        id: 7,
        title: "How to Win Friends and Influence People",
        author: "Dale Carnegie",
        category: "communication",
        description: "The Only Book You Need to Lead You to Success",
        rating: 4.7,
        pages: 320,
        year: 1936,
        tags: ["communication", "relationships", "influence", "social-skills"],
        summary: "Master the art of communication and build meaningful relationships that lead to success.",
        amazonLink: "https://amazon.com/dp/0671027034",
        image: "https://images-na.ssl-images-amazon.com/images/I/51PWIy1rHUL._SX329_BO1,204,203,200_.jpg"
    },
    
    // Productivity & Time Management
    {
        id: 8,
        title: "Deep Work",
        author: "Cal Newport",
        category: "productivity",
        description: "Rules for Focused Success in a Distracted World",
        rating: 4.5,
        pages: 304,
        year: 2016,
        tags: ["focus", "productivity", "concentration", "work"],
        summary: "Learn to focus without distraction on cognitively demanding tasks and produce better results.",
        amazonLink: "https://amazon.com/dp/1455586692",
        image: "https://images-na.ssl-images-amazon.com/images/I/41QodfX8R+L._SX329_BO1,204,203,200_.jpg"
    },
    {
        id: 9,
        title: "Getting Things Done",
        author: "David Allen",
        category: "productivity",
        description: "The Art of Stress-Free Productivity",
        rating: 4.3,
        pages: 352,
        year: 2001,
        tags: ["productivity", "organization", "stress-management", "workflow"],
        summary: "A comprehensive system for organizing tasks and achieving stress-free productivity.",
        amazonLink: "https://amazon.com/dp/0143126563",
        image: "https://images-na.ssl-images-amazon.com/images/I/41QY8EMMS2L._SX329_BO1,204,203,200_.jpg"
    },
    
    // Health & Wellness
    {
        id: 10,
        title: "The Miracle Morning",
        author: "Hal Elrod",
        category: "wellness",
        description: "The Not-So-Obvious Secret Guaranteed to Transform Your Life",
        rating: 4.4,
        pages: 172,
        year: 2012,
        tags: ["morning-routine", "wellness", "transformation", "habits"],
        summary: "Transform your life through a powerful morning routine that sets you up for success.",
        amazonLink: "https://amazon.com/dp/0979019710",
        image: "https://images-na.ssl-images-amazon.com/images/I/51UYrZWLwQL._SX329_BO1,204,203,200_.jpg"
    },
    
    // Finance & Wealth
    {
        id: 11,
        title: "Rich Dad Poor Dad",
        author: "Robert T. Kiyosaki",
        category: "finance",
        description: "What the Rich Teach Their Kids About Money That the Poor and Middle Class Do Not!",
        rating: 4.5,
        pages: 336,
        year: 1997,
        tags: ["financial-literacy", "wealth", "investing", "money-mindset"],
        summary: "Learn the fundamental differences in how the rich and poor think about money and wealth.",
        amazonLink: "https://amazon.com/dp/1612680194",
        image: "https://images-na.ssl-images-amazon.com/images/I/51u8ZRDCVoL._SX329_BO1,204,203,200_.jpg"
    },
    {
        id: 12,
        title: "The Millionaire Next Door",
        author: "Thomas J. Stanley",
        category: "finance",
        description: "The Surprising Secrets of America's Wealthy",
        rating: 4.4,
        pages: 272,
        year: 1996,
        tags: ["wealth-building", "frugality", "financial-habits", "millionaire-mindset"],
        summary: "Discover the real habits and characteristics of America's wealthy through extensive research.",
        amazonLink: "https://amazon.com/dp/1589795474",
        image: "https://images-na.ssl-images-amazon.com/images/I/51Zymoq7UnL._SX329_BO1,204,203,200_.jpg"
    },
    
    // Creativity & Innovation
    {
        id: 13,
        title: "Big Magic",
        author: "Elizabeth Gilbert",
        category: "creativity",
        description: "Creative Living Beyond Fear",
        rating: 4.3,
        pages: 276,
        year: 2015,
        tags: ["creativity", "inspiration", "fear", "artistic-life"],
        summary: "Embrace your creativity and live a life driven by curiosity rather than fear.",
        amazonLink: "https://amazon.com/dp/1594634726",
        image: "https://images-na.ssl-images-amazon.com/images/I/41VKGjGuQeL._SX329_BO1,204,203,200_.jpg"
    },
    
    // Resilience & Overcoming Challenges
    {
        id: 14,
        title: "Grit",
        author: "Angela Duckworth",
        category: "resilience",
        description: "The Power of Passion and Perseverance",
        rating: 4.4,
        pages: 352,
        year: 2016,
        tags: ["perseverance", "passion", "resilience", "achievement"],
        summary: "Discover why talent isn't everything and how grit is the key to outstanding achievement.",
        amazonLink: "https://amazon.com/dp/1501111116",
        image: "https://images-na.ssl-images-amazon.com/images/I/41VKGjGuQeL._SX329_BO1,204,203,200_.jpg"
    },
    {
        id: 15,
        title: "Man's Search for Meaning",
        author: "Viktor E. Frankl",
        category: "resilience",
        description: "An Introduction to Logotherapy",
        rating: 4.8,
        pages: 200,
        year: 1946,
        tags: ["meaning", "purpose", "resilience", "psychology"],
        summary: "A profound exploration of finding meaning in life's most difficult circumstances.",
        amazonLink: "https://amazon.com/dp/080701429X",
        image: "https://images-na.ssl-images-amazon.com/images/I/41s5xjIlhsL._SX329_BO1,204,203,200_.jpg"
    },
    
    // Additional Popular Books
    {
        id: 16,
        title: "The Subtle Art of Not Giving a F*ck",
        author: "Mark Manson",
        category: "personal-development",
        description: "A Counterintuitive Approach to Living a Good Life",
        rating: 4.2,
        pages: 224,
        year: 2016,
        tags: ["life-philosophy", "values", "happiness", "authenticity"],
        summary: "A refreshing approach to living a meaningful life by choosing what to care about.",
        amazonLink: "https://amazon.com/dp/0062457713",
        image: "https://images-na.ssl-images-amazon.com/images/I/51NiGlapXlL._SX329_BO1,204,203,200_.jpg"
    },
    {
        id: 17,
        title: "The 4-Hour Workweek",
        author: "Timothy Ferriss",
        category: "productivity",
        description: "Escape 9-5, Live Anywhere, and Join the New Rich",
        rating: 4.1,
        pages: 416,
        year: 2007,
        tags: ["lifestyle-design", "automation", "freedom", "entrepreneurship"],
        summary: "Learn to escape the 9-5 grind and design your ideal lifestyle through automation and outsourcing.",
        amazonLink: "https://amazon.com/dp/0307465357",
        image: "https://images-na.ssl-images-amazon.com/images/I/51KpUwBVQVL._SX329_BO1,204,203,200_.jpg"
    },
    {
        id: 18,
        title: "Daring Greatly",
        author: "Brené Brown",
        category: "personal-development",
        description: "How the Courage to Be Vulnerable Transforms the Way We Live, Love, Parent, and Lead",
        rating: 4.6,
        pages: 320,
        year: 2012,
        tags: ["vulnerability", "courage", "shame", "authenticity"],
        summary: "Embrace vulnerability as the birthplace of innovation, creativity, and change.",
        amazonLink: "https://amazon.com/dp/1592408419",
        image: "https://images-na.ssl-images-amazon.com/images/I/41VKGjGuQeL._SX329_BO1,204,203,200_.jpg"
    },
    {
        id: 19,
        title: "The Lean Startup",
        author: "Eric Ries",
        category: "business",
        description: "How Today's Entrepreneurs Use Continuous Innovation to Create Radically Successful Businesses",
        rating: 4.4,
        pages: 336,
        year: 2011,
        tags: ["entrepreneurship", "innovation", "startup", "business-strategy"],
        summary: "Learn how to build a sustainable business through validated learning and continuous innovation.",
        amazonLink: "https://amazon.com/dp/0307887898",
        image: "https://images-na.ssl-images-amazon.com/images/I/51T-sMqSMiL._SX329_BO1,204,203,200_.jpg"
    },
    {
        id: 20,
        title: "The Power of Habit",
        author: "Charles Duhigg",
        category: "personal-development",
        description: "Why We Do What We Do in Life and Business",
        rating: 4.5,
        pages: 416,
        year: 2012,
        tags: ["habits", "behavior", "psychology", "change"],
        summary: "Understand the science behind habits and learn how to transform your life by changing them.",
        amazonLink: "https://amazon.com/dp/081298160X",
        image: "https://images-na.ssl-images-amazon.com/images/I/51sjVdqXc2L._SX329_BO1,204,203,200_.jpg"
    }
];

// Book categories for filtering
const bookCategories = [
    { id: 'all', name: 'All Books', icon: 'fas fa-book' },
    { id: 'personal-development', name: 'Personal Development', icon: 'fas fa-user-plus' },
    { id: 'success', name: 'Success & Achievement', icon: 'fas fa-trophy' },
    { id: 'mindset', name: 'Mindset & Psychology', icon: 'fas fa-brain' },
    { id: 'mindfulness', name: 'Mindfulness & Spirituality', icon: 'fas fa-om' },
    { id: 'leadership', name: 'Leadership', icon: 'fas fa-users' },
    { id: 'communication', name: 'Communication', icon: 'fas fa-comments' },
    { id: 'productivity', name: 'Productivity', icon: 'fas fa-clock' },
    { id: 'wellness', name: 'Health & Wellness', icon: 'fas fa-heart' },
    { id: 'finance', name: 'Finance & Wealth', icon: 'fas fa-dollar-sign' },
    { id: 'creativity', name: 'Creativity', icon: 'fas fa-palette' },
    { id: 'resilience', name: 'Resilience', icon: 'fas fa-mountain' },
    { id: 'business', name: 'Business & Entrepreneurship', icon: 'fas fa-briefcase' }
];

// Function to get books by category
function getBooksByCategory(category) {
    if (category === 'all') {
        return booksDatabase;
    }
    return booksDatabase.filter(book => book.category === category);
}

// Function to search books
function searchBooks(query) {
    const searchTerm = query.toLowerCase();
    return booksDatabase.filter(book => 
        book.title.toLowerCase().includes(searchTerm) ||
        book.author.toLowerCase().includes(searchTerm) ||
        book.description.toLowerCase().includes(searchTerm) ||
        book.tags.some(tag => tag.toLowerCase().includes(searchTerm)) ||
        book.summary.toLowerCase().includes(searchTerm)
    );
}

// Function to get recommended books based on interests
function getRecommendedBooks(interests = []) {
    if (interests.length === 0) {
        // Return top-rated books if no interests specified
        return booksDatabase
            .sort((a, b) => b.rating - a.rating)
            .slice(0, 6);
    }
    
    const recommended = booksDatabase.filter(book => 
        interests.some(interest => 
            book.tags.includes(interest.toLowerCase()) ||
            book.category === interest.toLowerCase()
        )
    );
    
    return recommended.length > 0 ? recommended : booksDatabase.slice(0, 6);
}

// Function to get random books
function getRandomBooks(count = 3) {
    const shuffled = [...booksDatabase].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { booksDatabase, bookCategories, getBooksByCategory, searchBooks, getRecommendedBooks, getRandomBooks };
}