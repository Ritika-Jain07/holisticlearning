export interface Topic {
  id: string
  title: string
  ageGroup: "5-8" | "9-12" | "13-15" | "16-18"
  difficulty: "beginner" | "intermediate" | "advanced"
  duration: string
  description: string
  content: string
  videoPlaceholder: string
}

export interface Mentor {
  id: string
  name: string
  emoji: string
  specialty: string
  tagline: string
  description: string
  color: string
  topics: Topic[]
  dailyHabits: string[]
}

export const mentorsData: Mentor[] = [
  {
    id: "ishan",
    name: "Ishan Sharma",
    emoji: "📘",
    specialty: "Science & Math",
    tagline: "Master concepts with clarity and confidence",
    description:
      "Learn from Ishan's proven teaching methods that make complex science and math concepts simple and engaging for students of all ages.",
    color: "bg-gradient-teal-yellow",
    dailyHabits: [
      "Practice 10 minutes of mental math daily",
      "Observe one scientific phenomenon around you",
      'Ask "why" and "how" questions about everything',
      "Try a simple science experiment at home",
      "Read one interesting science fact",
    ],
    topics: [
      {
        id: "basic-math",
        title: "Fun with Numbers",
        ageGroup: "5-8",
        difficulty: "beginner",
        duration: "15 min",
        description: "Learn counting, addition, and subtraction through games and visual aids.",
        content:
          "Welcome to the magical world of numbers! Today we'll explore how numbers are everywhere around us. Let's start by counting objects in our room and then learn how adding numbers is like collecting treasures. We'll use colorful blocks and fun stories to make math feel like an adventure!",
        videoPlaceholder: "Animated counting game with colorful objects",
      },
      {
        id: "basic-science",
        title: "Science Wonders",
        ageGroup: "5-8",
        difficulty: "beginner",
        duration: "20 min",
        description: "Discover amazing facts about animals, plants, and the world around us.",
        content:
          "Did you know that butterflies taste with their feet? Science is full of amazing surprises! Today we'll explore the incredible world around us, from how plants drink water to why the sky is blue. We'll do simple experiments you can try at home with everyday items.",
        videoPlaceholder: "Fun science experiments for kids",
      },
      {
        id: "algebra-basics",
        title: "Algebra Adventures",
        ageGroup: "9-12",
        difficulty: "intermediate",
        duration: "25 min",
        description: "Introduction to variables and simple equations through real-world problems.",
        content:
          "Algebra might sound scary, but it's actually like being a detective! We use letters like x and y to represent mystery numbers, and then we solve puzzles to find out what they are. Let's start with simple equations and see how algebra helps us solve everyday problems like calculating how much money we need for shopping.",
        videoPlaceholder: "Interactive algebra problem solving",
      },
      {
        id: "physics-intro",
        title: "Physics Fundamentals",
        ageGroup: "13-15",
        difficulty: "intermediate",
        duration: "30 min",
        description: "Explore motion, forces, and energy through hands-on experiments.",
        content:
          "Physics is the science of how things move and interact in our universe. Today we'll explore Newton's laws of motion through fun experiments. We'll see how forces work by building simple machines and understand energy by observing pendulums and springs. Physics explains everything from why we don't float away to how rockets reach space!",
        videoPlaceholder: "Physics experiments and demonstrations",
      },
      {
        id: "calculus-intro",
        title: "Calculus Concepts",
        ageGroup: "16-18",
        difficulty: "advanced",
        duration: "35 min",
        description: "Understanding rates of change and basic derivatives with real applications.",
        content:
          "Calculus is the mathematics of change and motion. It helps us understand how things change over time - from the speed of a car to the growth of populations. We'll start with the concept of limits and gradually build up to derivatives. Don't worry, we'll use plenty of visual examples and real-world applications to make these concepts clear and meaningful.",
        videoPlaceholder: "Calculus visualization and applications",
      },
    ],
  },
  {
    id: "nandani",
    name: "Nandani Agrawal",
    emoji: "🌿",
    specialty: "Spirituality & Finance",
    tagline: "Discover inner peace and financial wisdom",
    description:
      "Inspired by Brahma Kumaris teachings, Nandani guides students through mindfulness practices and financial literacy for holistic growth.",
    color: "bg-gradient-sky-teal",
    dailyHabits: [
      "Take 5 deep breaths when feeling stressed",
      "Practice gratitude by naming 3 good things",
      "Spend 10 minutes in quiet reflection",
      "Show kindness to someone today",
      "Connect with nature for a few minutes",
      "Practice positive affirmations",
      "Meditate for inner peace",
    ],
    topics: [
      {
        id: "breathing-basics",
        title: "Breathing Buddies",
        ageGroup: "5-8",
        difficulty: "beginner",
        duration: "10 min",
        description: "Learn simple breathing exercises to feel calm and happy.",
        content:
          'Let\'s meet our breathing buddy - our breath! Just like we have a heartbeat, we have a breath that\'s always with us. We\'ll learn fun breathing games like "balloon breathing" where we imagine inflating a balloon in our belly, and "flower breathing" where we smell a beautiful flower and blow out birthday candles.',
        videoPlaceholder: "Animated breathing exercises for children",
      },
      {
        id: "emotions-understanding",
        title: "Feeling Friends",
        ageGroup: "5-8",
        difficulty: "beginner",
        duration: "15 min",
        description: "Identify and understand different emotions in a fun, safe way.",
        content:
          "Emotions are like different colored clouds in our sky of feelings. Sometimes we have happy yellow clouds, sometimes sad blue ones, and sometimes angry red ones. All feelings are okay! We'll learn to name our emotions, understand why we feel them, and discover healthy ways to express them through stories and games.",
        videoPlaceholder: "Emotional awareness activities for kids",
      },
      {
        id: "mindfulness-basics",
        title: "Present Moment Magic",
        ageGroup: "9-12",
        difficulty: "intermediate",
        duration: "20 min",
        description: "Introduction to mindfulness and staying present in daily activities.",
        content:
          "Mindfulness is like having a superpower - the ability to pay attention to right now! We'll practice mindful eating by really tasting our food, mindful walking by feeling each step, and mindful listening by hearing all the sounds around us. This helps us feel calmer and more focused in everything we do.",
        videoPlaceholder: "Mindfulness exercises for tweens",
      },
      {
        id: "meditation-practice",
        title: "Meditation Mastery",
        ageGroup: "13-15",
        difficulty: "intermediate",
        duration: "25 min",
        description: "Learn various meditation techniques for stress relief and focus.",
        content:
          "Meditation is like going to the gym for your mind! We'll explore different types of meditation including focused breathing, body scans, and loving-kindness meditation. You'll learn how just 10-15 minutes of daily practice can improve your concentration, reduce anxiety, and help you feel more balanced and peaceful.",
        videoPlaceholder: "Guided meditation sessions for teens",
      },
      {
        id: "spiritual-wisdom",
        title: "Spiritual Wisdom",
        ageGroup: "16-18",
        difficulty: "advanced",
        duration: "30 min",
        description: "Explore deeper spiritual concepts and develop inner wisdom inspired by Brahma Kumaris teachings.",
        content:
          "Drawing from the wisdom of Brahma Kumaris, we'll explore concepts of self-realization, positive thinking, and spiritual values. Learn how to cultivate inner strength, develop a positive mindset, and understand your true spiritual nature. These teachings will help you navigate life's challenges with grace and wisdom.",
        videoPlaceholder: "Spiritual wisdom and self-realization guidance",
      },
    ],
  },
  {
    id: "artha",
    name: "Coach Artha",
    emoji: "💰",
    specialty: "Finance & Life Skills",
    tagline: "Build practical skills for real-world success",
    description:
      "Master financial literacy, time management, and essential life skills that will serve you throughout your journey to independence.",
    color: "bg-gradient-pink-purple",
    dailyHabits: [
      "Track one expense or saving today",
      "Plan tomorrow's priorities tonight",
      "Learn one new practical skill",
      "Practice good communication with family",
      "Set and work toward a small goal",
    ],
    topics: [
      {
        id: "money-basics",
        title: "Piggy Bank Wisdom",
        ageGroup: "5-8",
        difficulty: "beginner",
        duration: "15 min",
        description: "Learn about coins, saving, and the value of money through fun activities.",
        content:
          "Money is a tool that helps us get things we need and want! We'll learn about different coins and bills, practice counting money, and discover the magic of saving. We'll play store games and learn that money comes from work, and saving helps us buy special things later.",
        videoPlaceholder: "Money counting games and saving activities",
      },
      {
        id: "time-management-kids",
        title: "Time Treasure Hunt",
        ageGroup: "5-8",
        difficulty: "beginner",
        duration: "12 min",
        description: "Understanding time, schedules, and organizing daily activities.",
        content:
          "Time is like invisible treasure that we use every day! We'll learn to read clocks, understand morning and evening routines, and create fun schedules. We'll discover how planning our day helps us have time for both work and play, making every day an adventure.",
        videoPlaceholder: "Time management activities for young children",
      },
      {
        id: "budgeting-tweens",
        title: "Smart Spending",
        ageGroup: "9-12",
        difficulty: "intermediate",
        duration: "20 min",
        description: "Introduction to budgeting, needs vs wants, and making smart choices.",
        content:
          "A budget is like a map for your money! We'll learn the difference between things we need (like food and clothes) and things we want (like toys and games). We'll practice making spending plans, comparing prices, and understanding how to save for bigger goals while still enjoying small treats.",
        videoPlaceholder: "Budgeting basics and smart spending for kids",
      },
      {
        id: "financial-planning",
        title: "Money Management",
        ageGroup: "13-15",
        difficulty: "intermediate",
        duration: "25 min",
        description: "Learn about banking, interest, and long-term financial planning.",
        content:
          "Understanding money management is a crucial life skill! We'll explore how banks work, what interest means, and how to create realistic budgets. You'll learn about different ways to save and invest money, understand credit basics, and start thinking about financial goals for your future.",
        videoPlaceholder: "Teen financial literacy and banking basics",
      },
      {
        id: "life-skills-advanced",
        title: "Adult Life Preparation",
        ageGroup: "16-18",
        difficulty: "advanced",
        duration: "30 min",
        description: "Essential skills for independent living including taxes, insurance, and career planning.",
        content:
          "Get ready for adult life with confidence! We'll cover essential topics like understanding taxes, choosing insurance, managing credit responsibly, and planning for college or career expenses. You'll also learn practical skills like apartment hunting, job interviewing, and building a professional network.",
        videoPlaceholder: "Life skills preparation for young adults",
      },
    ],
  },
  {
    id: "mira",
    name: "Mira Kapoor",
    emoji: "📖",
    specialty: "History & Civics",
    tagline: "Explore the past to understand the present",
    description:
      "Journey through time with Mira as she brings history to life and helps you understand how the past shapes our world today.",
    color: "bg-gradient-purple-pink",
    dailyHabits: [
      "Read about one historical event daily",
      "Connect current events to historical patterns",
      "Practice critical thinking about sources",
      "Learn about different cultures and civilizations",
      "Reflect on lessons from the past",
    ],
    topics: [
      {
        id: "ancient-stories",
        title: "Ancient Adventures",
        ageGroup: "5-8",
        difficulty: "beginner",
        duration: "15 min",
        description: "Discover exciting stories from ancient civilizations through fun tales.",
        content:
          "Long, long ago, people lived very differently than we do today! Let's explore ancient Egypt with its amazing pyramids, meet brave knights in medieval castles, and discover how people in ancient India created beautiful art and stories. History is full of adventures waiting to be discovered!",
        videoPlaceholder: "Animated historical stories for children",
      },
      {
        id: "world-cultures",
        title: "Cultures Around the World",
        ageGroup: "9-12",
        difficulty: "intermediate",
        duration: "20 min",
        description: "Learn about different cultures, traditions, and ways of life across the globe.",
        content:
          "Our world is like a beautiful tapestry made of many different cultures! We'll explore festivals from around the world, learn about different foods, languages, and traditions. Understanding other cultures helps us appreciate diversity and become global citizens.",
        videoPlaceholder: "Cultural exploration and world traditions",
      },
      {
        id: "indian-history",
        title: "Indian Heritage",
        ageGroup: "13-15",
        difficulty: "intermediate",
        duration: "25 min",
        description: "Explore India's rich history, freedom struggle, and cultural heritage.",
        content:
          "India has a rich and diverse history spanning thousands of years. We'll journey through ancient civilizations, medieval empires, and the freedom struggle. Learn about great leaders, cultural achievements, and how India's past continues to influence the present.",
        videoPlaceholder: "Indian history and heritage exploration",
      },
      {
        id: "civics-democracy",
        title: "Democracy & Governance",
        ageGroup: "16-18",
        difficulty: "advanced",
        duration: "30 min",
        description: "Understand democratic principles, governance, and civic responsibilities.",
        content:
          "Democracy is more than just voting - it's about active participation in society. We'll explore how governments work, understand your rights and responsibilities as a citizen, and learn how you can make a positive impact in your community and country.",
        videoPlaceholder: "Civics education and democratic principles",
      },
    ],
  },
  {
    id: "rahul",
    name: "Rahul Sen",
    emoji: "✍️",
    specialty: "Literature & Creative Writing",
    tagline: "Unleash the power of words and imagination",
    description:
      "Discover the magic of storytelling and creative expression with Rahul, who helps students develop their writing skills and love for literature.",
    color: "bg-gradient-indigo-purple",
    dailyHabits: [
      "Write in a journal for 10 minutes daily",
      "Read a poem or short story",
      "Practice creative writing exercises",
      "Observe and describe your surroundings",
      "Learn new vocabulary words",
    ],
    topics: [
      {
        id: "story-telling",
        title: "Story Magic",
        ageGroup: "5-8",
        difficulty: "beginner",
        duration: "15 min",
        description: "Create magical stories and learn the basics of storytelling.",
        content:
          "Every great story starts with 'Once upon a time...' Let's create magical adventures together! We'll learn about characters, settings, and plots through fun activities. You'll discover that you have amazing stories inside you just waiting to come out!",
        videoPlaceholder: "Creative storytelling for young children",
      },
      {
        id: "poetry-fun",
        title: "Poetry Playground",
        ageGroup: "9-12",
        difficulty: "intermediate",
        duration: "20 min",
        description: "Explore different types of poetry and create your own verses.",
        content:
          "Poetry is like painting with words! We'll explore rhymes, rhythms, and different types of poems. From silly limericks to beautiful haikus, you'll learn how poets use words to create music and paint pictures in our minds.",
        videoPlaceholder: "Poetry writing and appreciation for kids",
      },
      {
        id: "creative-writing",
        title: "Creative Expression",
        ageGroup: "13-15",
        difficulty: "intermediate",
        duration: "25 min",
        description: "Develop creative writing skills through various genres and techniques.",
        content:
          "Creative writing is your chance to explore different worlds and express your unique voice. We'll work on character development, plot structure, and descriptive writing. Whether you want to write fantasy, mystery, or realistic fiction, we'll help you craft compelling stories.",
        videoPlaceholder: "Creative writing techniques for teens",
      },
      {
        id: "literature-analysis",
        title: "Literary Analysis",
        ageGroup: "16-18",
        difficulty: "advanced",
        duration: "30 min",
        description: "Analyze great works of literature and develop critical thinking skills.",
        content:
          "Great literature offers insights into the human experience. We'll analyze classic and contemporary works, exploring themes, symbolism, and literary techniques. You'll develop critical thinking skills and learn to appreciate the artistry of great writers.",
        videoPlaceholder: "Literature analysis and critical thinking",
      },
    ],
  },
  {
    id: "ananya",
    name: "Ananya Das",
    emoji: "🎨",
    specialty: "Arts & Music",
    tagline: "Express yourself through creativity and rhythm",
    description:
      "Explore the world of visual arts and music with Ananya, who helps students discover their creative talents and artistic expression.",
    color: "bg-gradient-rose-orange",
    dailyHabits: [
      "Sketch or doodle for 15 minutes daily",
      "Listen to different types of music",
      "Practice a musical instrument or singing",
      "Observe colors and patterns in nature",
      "Try a new art technique or craft",
    ],
    topics: [
      {
        id: "art-basics",
        title: "Colorful Creations",
        ageGroup: "5-8",
        difficulty: "beginner",
        duration: "20 min",
        description: "Learn basic art techniques using colors, shapes, and simple materials.",
        content:
          "Art is everywhere around us! We'll explore colors, shapes, and textures through fun activities. Learn to draw simple objects, mix colors, and create beautiful artwork using everyday materials. Every child is an artist - let's discover your creative superpowers!",
        videoPlaceholder: "Basic art activities for young children",
      },
      {
        id: "music-rhythm",
        title: "Musical Adventures",
        ageGroup: "9-12",
        difficulty: "intermediate",
        duration: "25 min",
        description: "Explore rhythm, melody, and basic music theory through interactive activities.",
        content:
          "Music is the universal language that speaks to everyone! We'll explore rhythm by clapping and moving, learn about different instruments, and understand basic music theory. Whether you want to sing, play an instrument, or just appreciate music better, this is your starting point.",
        videoPlaceholder: "Music education and rhythm activities",
      },
      {
        id: "visual-arts",
        title: "Visual Arts Mastery",
        ageGroup: "13-15",
        difficulty: "intermediate",
        duration: "30 min",
        description: "Develop advanced art skills in drawing, painting, and digital art.",
        content:
          "Take your artistic skills to the next level! We'll explore advanced drawing techniques, color theory, composition, and even digital art basics. Learn about famous artists and art movements while developing your own unique artistic style.",
        videoPlaceholder: "Advanced visual arts techniques for teens",
      },
      {
        id: "creative-portfolio",
        title: "Creative Portfolio",
        ageGroup: "16-18",
        difficulty: "advanced",
        duration: "35 min",
        description: "Build a professional creative portfolio and explore art careers.",
        content:
          "Ready to take your creativity seriously? We'll help you build a professional portfolio, explore different art careers, and understand the business side of creative work. Whether you're interested in graphic design, fine arts, or music production, we'll guide your creative journey.",
        videoPlaceholder: "Creative portfolio development and art careers",
      },
    ],
  },
  {
    id: "aryan",
    name: "Aryan Verma",
    emoji: "💻",
    specialty: "Coding & Tech",
    tagline: "Build the future with code and technology",
    description:
      "Learn programming, web development, and technology skills with Aryan, who makes coding accessible and fun for all ages.",
    color: "bg-gradient-cyan-blue",
    dailyHabits: [
      "Practice coding for 20 minutes daily",
      "Learn about new technologies and trends",
      "Work on a personal coding project",
      "Debug and improve existing code",
      "Explore tech news and innovations",
    ],
    topics: [
      {
        id: "coding-basics",
        title: "Code Adventures",
        ageGroup: "5-8",
        difficulty: "beginner",
        duration: "20 min",
        description: "Introduction to coding concepts through games and visual programming.",
        content:
          "Coding is like giving instructions to a computer! We'll start with fun visual programming tools where you can drag and drop blocks to create animations and games. Learn basic concepts like sequences, loops, and conditions through exciting activities.",
        videoPlaceholder: "Visual programming and coding games for kids",
      },
      {
        id: "web-basics",
        title: "Web Creation",
        ageGroup: "9-12",
        difficulty: "intermediate",
        duration: "25 min",
        description: "Learn HTML, CSS basics, and create your first websites.",
        content:
          "The internet is built with code, and you can be part of it! We'll learn HTML to create web pages and CSS to make them look beautiful. By the end of this lesson, you'll have created your very own website that you can share with friends and family.",
        videoPlaceholder: "Web development basics for tweens",
      },
      {
        id: "programming-fundamentals",
        title: "Programming Logic",
        ageGroup: "13-15",
        difficulty: "intermediate",
        duration: "30 min",
        description: "Learn programming fundamentals with Python and JavaScript.",
        content:
          "Real programming starts here! We'll learn Python and JavaScript, two of the most popular programming languages. Understand variables, functions, and algorithms while building practical projects like calculators, games, and interactive websites.",
        videoPlaceholder: "Programming fundamentals with Python and JavaScript",
      },
      {
        id: "advanced-development",
        title: "Software Development",
        ageGroup: "16-18",
        difficulty: "advanced",
        duration: "35 min",
        description: "Advanced programming concepts and software development practices.",
        content:
          "Ready for serious software development? We'll explore advanced programming concepts, learn about databases, APIs, and modern development frameworks. Build real-world applications and understand software engineering principles that will prepare you for a tech career.",
        videoPlaceholder: "Advanced software development and engineering",
      },
    ],
  },
]

export const getMentorById = (id: string): Mentor | undefined => {
  return mentorsData.find((mentor) => mentor.id === id)
}

export const getTopicsByAgeGroup = (mentorId: string, ageGroup: string): Topic[] => {
  const mentor = getMentorById(mentorId)
  if (!mentor) return []

  return mentor.topics.filter((topic) => topic.ageGroup === ageGroup)
}
