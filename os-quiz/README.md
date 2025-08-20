# OS Quiz App 🖥️⚡

A **frontend-only gamified quiz app** for learning Operating Systems concepts with React, TailwindCSS, and Framer Motion.

## ✨ Features

### 🎯 Core Quiz Types
- **MCQs with Emojis** - Visual questions like "⚡ + 🖥️ = ?"
- **True/False** - Quick knowledge checks with fun icons
- **Matching** - Connect concepts with their descriptions
- **Multiple Choice** - Traditional quiz format with explanations

### 🏆 Gamification System
- **XP Points & Levels** - Earn experience and level up
- **Streaks & Combos** - Build momentum with consecutive correct answers
- **Badges** - Unlock achievements like "Deadlock Breaker" and "Paging Pro"
- **Progress Tracking** - Monitor your learning journey

### 🎮 Learning Modes
- **📖 Learn Mode** - Study with explanations and no time pressure
- **🎮 Quiz Mode** - Timed challenges with scoring
- **⚔️ Challenge Mode** - 2-player local competition
- **🏆 Leaderboard** - Track your progress and achievements

### 🎨 UI/UX Features
- **Smooth Animations** - Powered by Framer Motion
- **Responsive Design** - Works on all devices
- **Modern Interface** - Clean, intuitive design with TailwindCSS
- **Progress Visualization** - Charts and progress bars

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd os-quiz
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Build for Production
```bash
npm run build
npm run preview
```

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.jsx      # Navigation bar with user progress
│   └── QuizCard.jsx    # Individual quiz question display
├── pages/              # Main application pages
│   ├── Home.jsx        # Landing page with navigation
│   ├── LearnMode.jsx   # Study mode with explanations
│   ├── QuizMode.jsx    # Timed quiz challenges
│   ├── ChallengeMode.jsx # 2-player local mode
│   └── Leaderboard.jsx # Progress tracking and stats
├── data/               # Quiz data and configuration
│   ├── quizData.js     # Questions, categories, difficulties
│   └── badges.js       # Achievement badges and requirements
├── utils/              # Utility functions
│   ├── localStorage.js # Data persistence helpers
│   └── xpSystem.js     # XP calculation and leveling logic
├── contexts/           # React context providers
│   └── UserContext.jsx # User state and progress management
├── App.jsx             # Main application component
└── main.jsx            # Application entry point
```

## 📊 Quiz Data Structure

The app includes 10 sample OS questions covering:

- **Process Scheduling** 🔄
- **Memory Management** 🧠
- **Deadlocks** 🔒
- **Processes & Threads** 👥
- **File Systems** 📁
- **Synchronization** 🤝
- **Networking** 🌐

Each question includes:
- Question text with emojis
- Multiple choice options
- Correct answer
- Detailed explanation
- XP reward
- Difficulty level
- Category

## 🎯 Badge System

Earn badges for various achievements:

- **First Steps** 🚶‍♂️ - Answer your first question
- **Hot Streak** 🔥 - 3+ correct answers in a row
- **Deadlock Breaker** 🔓 - Master deadlock concepts
- **OS Scholar** 🎓 - Reach level 10
- **Perfect Score** 💯 - 100% on quizzes
- **Speed Demon** ⚡ - Fast answering
- **Challenge Champion** ⚔️ - Win challenge mode games

## 💾 Data Persistence

All user data is stored locally using:
- **localStorage** for user progress, XP, and badges
- **No backend required** - completely frontend-only
- **Automatic data initialization** for new users
- **Progress backup** across browser sessions

## 🎨 Customization

### Adding New Questions
Edit `src/data/quizData.js` to add new questions:

```javascript
{
  id: 11,
  type: "mcq",
  category: "scheduling",
  difficulty: 2,
  question: "Your question here?",
  options: ["Option 1", "Option 2", "Option 3", "Option 4"],
  answer: "Correct Answer",
  explanation: "Detailed explanation...",
  emojis: ["📚", "💡"],
  xp: 15
}
```

### Adding New Badges
Edit `src/data/badges.js` to add new achievements:

```javascript
{
  id: "new-badge",
  name: "Badge Name 🏆",
  description: "Description of the badge",
  icon: "🏆",
  color: "blue",
  requirement: { type: "questions", count: 50 },
  xpReward: 100
}
```

## 🔧 Technologies Used

- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **TailwindCSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **React Router** - Client-side routing
- **Lucide React** - Icon library
- **LocalStorage** - Data persistence

## 📱 Responsive Design

The app is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones
- All modern browsers

## 🚀 Future Enhancements

Potential features for future versions:
- **Drag & Drop Puzzles** - Interactive OS concept diagrams
- **Flashcard Mode** - Spaced repetition learning
- **Story Mode** - Narrative-driven learning
- **Multiplayer Online** - Real-time competitions
- **Export Progress** - Share achievements
- **Dark Mode** - Theme customization

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Operating Systems concepts and questions
- React and TailwindCSS communities
- Framer Motion for smooth animations
- Lucide for beautiful icons

---

**Happy Learning! 🎓✨**

Start your OS journey today and become an Operating Systems expert!
