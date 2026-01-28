# 📚 Smart Study Planner

> AI-powered DSA study plan generator using Gemini API

Create personalized, realistic study plans for Data Structures and Algorithms based on your available time and goals.

[![Node.js](https://img.shields.io/badge/Node.js-v14+-green.svg)](https://nodejs.org/)
[![Gemini API](https://img.shields.io/badge/Gemini-API-orange.svg)](https://ai.google.dev/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

---

## 🎯 Features

- **Personalized Study Plans** - Generate custom DSA roadmaps based on your schedule
- **AI-Powered** - Leverages Google's Gemini API for intelligent plan creation
- **Flexible Scheduling** - Set different study hours for weekdays and weekends
- **Realistic Goals** - Plans designed to be achievable and sustainable
- **Clean UI** - Modern, responsive interface with smooth page transitions
- **Interactive Loading** - Engaging loading page with DSA facts while plan generates

---

## 🖼️ Demo

### 1. Input Form
User enters:
- DSA topic (e.g., "Sliding Window", "Binary Search")
- Total days available for study
- Daily study hours (weekdays and weekends)
<img width="1902" height="1067" alt="image" src="https://github.com/user-attachments/assets/b3b3eb38-a3fb-4294-9c28-58b820da3ff2" />


### 2. Loading Page
- Smooth page transitions
- Rotating DSA facts and tips
- Minimum 5-second display for better UX
- Progress indicators
<img width="1876" height="1022" alt="image" src="https://github.com/user-attachments/assets/6a669a15-c742-40a1-9f19-64a1c0c97353" />


### 3. Study Plan Display
- Day-by-day breakdown
- Practice problems with difficulty levels
- Time allocation for each activity
- Learning progression from basics to mastery
- Completion criteria and success metrics
<img width="1710" height="1072" alt="image" src="https://github.com/user-attachments/assets/cbd40605-048a-4868-92e9-dedae9a21657" />

---

## 🛠️ Tech Stack

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with smooth transitions
- **Vanilla JavaScript** - Clean, dependency-free code
- **Google Fonts (Inter)** - Professional typography

### AI Integration
- **Google Gemini API** - Advanced language model for plan generation
- **Axios** - HTTP client for API calls

### Tools & Libraries
- **Page Transitions CSS** - Custom smooth animations
- **Responsive Design** - Mobile-first approach

---

## 🚀 Getting Started

### Prerequisites

- Modern web browser (Chrome, Firefox, Safari, Edge)
- Gemini API key ([Get one here](https://makersuite.google.com/app/apikey))
- Basic text editor

### Installation

1. **Clone or Download the repository**
   ```bash
   git clone https://github.com/yourusername/smart-study-planner.git
   cd smart-study-planner
   ```

2. **Add your Gemini API key**
   
   Open `index.js` and replace the placeholder with your API key:
   ```javascript
   const API_KEY = 'your_gemini_api_key_here';
   ```

3. **Open the application**
   
   Simply open `index.html` in your web browser, or use a local server:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js http-server
   npx http-server
   ```

4. **Access the app**
   
   Navigate to: `http://localhost:8000`

---

## 📁 Project Structure

```
smart-study-planner/
│
├── index.html              # Main input form page
├── loading.html            # Loading page with transitions
├── result.html             # Study plan display page
│
├── css/
│   ├── styles.css         # Global styles
│   └── transitions.css    # Page transition animations
│
├── js/
│   ├── index.js          # Form handling & API integration
│   ├── loading.js        # Loading page logic & facts rotation
│   └── result.js         # Study plan rendering
│
├── assets/
│   └── images/           # Screenshots and icons
│
└── README.md             # Project documentation
```

---

## 🎨 Page Flow

```
Input Form (index.html)
        ↓
   User submits topic & schedule
        ↓
Smooth transition to Loading Page (loading.html)
        ↓
   Gemini API generates plan (5 sec minimum)
        ↓
   Rotating DSA facts displayed
        ↓
Smooth transition to Result Page (result.html)
        ↓
   Study plan rendered with full breakdown
```

---

## ⚡ Key Implementation Details

### 1. Smooth Page Transitions

All pages include custom fade-in/fade-out animations:

```javascript
// Entry animation
window.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => document.body.classList.add('loaded'), 10);
});

// Exit animation
document.body.classList.add('exiting');
setTimeout(() => window.location.href = nextPage, 500);
```

### 2. Loading Page UX

- **Minimum Display Time**: 5 seconds guaranteed, even if API responds faster
- **Rotating Facts**: 8 DSA facts cycle every 5 seconds
- **Progress Indicators**: Visual feedback during generation

```javascript
const startTime = Date.now();
const MIN_DISPLAY_TIME = 5000;

// Wait for remaining time before redirecting
const elapsedTime = Date.now() - startTime;
const remainingTime = Math.max(0, MIN_DISPLAY_TIME - elapsedTime);

setTimeout(() => redirect(), remainingTime);
```

### 3. AI Prompt Engineering

Carefully crafted prompts ensure consistent, structured responses:

```javascript
const prompt = `Create a ${totalDays}-day study plan for ${topic}
with ${weekdayHours} hours on weekdays and ${weekendHours} hours on weekends.

Include:
- Daily topic breakdown
- Practice problems (with LeetCode numbers)
- Time allocation
- Learning progression
- Completion criteria`;
```

---

## ⚠️ API Limitations & Handling

### Gemini API Quota

The project uses **Google's Gemini API**, which operates on a quota-based model:

- **Free Tier**: Limited requests per minute/day
- **Rate Limits**: Can be reached during development/testing
- **Quota Reset**: Usually resets daily

### Design Philosophy

The application is designed with API limitations in mind:

✅ **Decoupled Architecture**
- AI logic separated from UI rendering
- Can easily swap or mock API responses
- System flow remains demonstrable

✅ **Error Handling**
```javascript
try {
    const response = await callGeminiAPI();
    displayPlan(response);
} catch (error) {
    showUserFriendlyMessage('Failed to generate plan. Please try again.');
}
```

✅ **Demo Mode Ready**
- Stored responses can be used for demonstrations
- Mock data available for testing without API calls
- Overall functionality remains showcaseable

### During API Limit Issues

If you hit API limits during development:

1. **Wait for quota reset** (usually 1 minute or 24 hours)
2. **Use mock data** for testing UI/UX
3. **Cache responses** for repeated demos
4. **Implement retry logic** with exponential backoff

This reflects **real-world API handling** and production constraints.

---

## 🎯 Interview Talking Points

### Technical Implementation

1. **AI Integration**
   - Gemini API for intelligent content generation
   - Structured prompt engineering for consistent outputs
   - Response parsing and formatting

2. **User Experience**
   - Smooth page transitions for professional feel
   - Loading states with engaging content
   - Minimum display time prevents jarring UX
   - Responsive design for all devices

3. **Code Quality**
   - Clean, readable JavaScript
   - Separation of concerns (HTML/CSS/JS)
   - Reusable transition system
   - Error handling and edge cases

4. **Problem Solving**
   - Handling API quota limitations
   - Creating smooth user experience despite async operations
   - Balancing functionality with real-world constraints

---

## 🚀 Future Enhancements

### Immediate Next Steps

- [ ] **Backend API Proxy** - Secure API key management with Express.js
- [ ] **Environment Variables** - Move API key to `.env` file
- [ ] **User Authentication** - Save and access previous study plans
- [ ] **Local Storage** - Cache generated plans for offline access

### Feature Additions

- [ ] **AI Response Caching** - Redis or in-memory caching to reduce API calls
- [ ] **Multiple Topics** - Generate plans for multiple DSA topics at once
- [ ] **Progress Tracking** - Mark completed days and topics
- [ ] **Export Options** - Download plans as PDF or calendar events
- [ ] **Retry & Fallback Logic** - Automatic retry on API failures
- [ ] **Analytics Dashboard** - Track study patterns and completion rates

### Technical Improvements

- [ ] **Database Integration** - PostgreSQL/MongoDB for persistence
- [ ] **Rate Limiting** - Implement request throttling
- [ ] **WebSocket Support** - Real-time plan updates
- [ ] **CI/CD Pipeline** - Automated testing and deployment
- [ ] **Docker Containerization** - Consistent deployment environments

---

## 📌 What I Learned

### Technical Skills

**Full-stack Development Concepts**
- Client-side JavaScript for dynamic interactions
- Asynchronous programming with async/await
- Promise handling and error management
- DOM manipulation and event handling

**AI API Integration**
- Working with advanced language models (Gemini)
- Prompt engineering for structured outputs
- Parsing and formatting AI-generated responses
- Handling API rate limits and quotas

**UI/UX Implementation**
- Designing intuitive user interfaces
- Creating smooth page transitions with CSS/JS
- Loading states and user feedback
- Responsive design principles
- Progressive enhancement

**Real-world Problem Solving**
- Managing API quota constraints
- Graceful error handling and recovery
- Balancing features with limitations
- Creating demonstrable systems under constraints

### Soft Skills

- **Project Planning** - Breaking down features into manageable tasks
- **Time Management** - Delivering functional MVP within constraints
- **Documentation** - Writing clear, comprehensive README
- **Presentation** - Showcasing technical work effectively

---

## 🎓 Project Context

**Academic Background**: MCA, NIT Kurukshetra  
**Project Type**: Personal portfolio project demonstrating full-stack and AI integration skills  
**Timeline**: Developed as interview preparation showcase  
**Focus**: Practical implementation of modern web technologies with AI

---

## 💡 Design Decisions

### Why Client-Side API Calls?

For this **MVP/demo version**, API calls are made from the frontend to:
- ✅ Reduce complexity for rapid development
- ✅ Focus on core functionality and UX
- ✅ Demonstrate AI integration concepts
- ✅ Enable quick iterations and testing

**Next Version** will implement:
- Backend proxy with Express.js
- Environment variable management
- Proper security with API keys server-side
- Rate limiting and caching

### Why Vanilla JavaScript?

- ✅ No build tools or compilation required
- ✅ Demonstrates core JavaScript skills
- ✅ Faster loading with zero dependencies
- ✅ Easy to understand and modify
- ✅ Shows fundamental understanding vs framework reliance

---

## 🤝 Contributing

While this is a personal project, suggestions and improvements are welcome!

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/improvement`)
3. Commit your changes (`git commit -m 'Add some improvement'`)
4. Push to the branch (`git push origin feature/improvement`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👤 Author

**Suraj Pandey**

- 🎓 **Education**: MCA, NIT Kurukshetra
- 💼 **Role**: Aspiring Software Engineer
- 📧 **Email**: suraj.pandey.dev.2002@gmail.com
- 🔗 **LinkedIn**: https://www.linkedin.com/in/suraj-pandey1115/
- 🐙 **GitHub**: https://github.com/shrinefrost
- 🌐 **Portfolio**: [surajpandey.dev](https://surajpandey.dev)

---

## 🙏 Acknowledgments

- **Google Gemini API** - For enabling AI-powered study plan generation
- **NIT Kurukshetra** - For comprehensive MCA program
- **LeetCode Community** - For DSA problem inspiration and practice resources
- **Open Source Community** - For amazing tools and learning resources

---

## 📧 Questions or Feedback?

Feel free to reach out:
- 📧 Email: suraj.pandey.dev.2002@gmail.com
- 💬 Open an issue on GitHub
- 📱 Connect on LinkedIn

---

<div align="center">

**Built with ❤️ for aspiring software engineers**

*Demonstrating practical skills in web development, AI integration, and user experience design*

[⬆ Back to Top](#-smart-study-planner)

</div>
