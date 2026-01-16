# 🇮🇹 Italian Homeschool Curriculum Platform

An interactive web platform for homeschooling families following the Italian first-grade (Classe Prima) curriculum. This comprehensive learning management system helps parents organize, track, and deliver education that meets official Italian Ministry of Education standards.

## 📚 Features

### **Complete Curriculum Coverage**
- ✅ All 11 subjects from the official Italian curriculum
- ✅ Detailed learning objectives for each subject area
- ✅ Practical activities and exercises
- ✅ Weekly hour recommendations
- ✅ Learning progression tracking

### **Interactive Subject Management**
- 📖 Italian Language (Listening, Speaking, Reading, Writing, Grammar)
- 🔢 Mathematics (Numbers, Calculations, Geometry, Measurement, Patterns)
- 🔬 Science
- 📜 History
- 🗺️ Geography
- 🇬🇧 English
- 🎨 Art
- 🎵 Music
- ⚽ Physical Education
- 🏛️ Civic Education

### **Progress Tracking**
- Track your child's achievement of end-of-year expectations
- Visual progress indicators
- Persistent storage using local browser storage
- Checklist-based assessment

### **Resources & Guidance**
- Expert homeschooling tips
- Assessment guidelines
- Learning materials recommendations
- Official curriculum document reference

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Italian-Curriculum-
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser to `http://localhost:3000`

### Building for Production

```bash
npm run build
```

The optimized production build will be in the `dist` folder.

## 🎯 How to Use

### For Parents

1. **Explore Subjects**: Click on any subject card to view detailed learning objectives and activities
2. **Track Progress**: Use the Progress Tracker tab to monitor your child's achievement
3. **Get Guidance**: Check the Tips & Resources tab for homeschooling best practices
4. **Plan Your Week**: Use the weekly hour recommendations to structure your schedule

### Subject Organization

Each subject includes:
- **Learning Objectives**: What your child should achieve
- **Practical Activities**: Hands-on exercises and projects
- **Progression Guidelines**: How skills develop throughout the year
- **Weekly Hours**: Time recommendations aligned with Italian standards

## 📖 Curriculum Details

### Based on Official Standards

This platform implements the curriculum guidelines from the Italian Ministry of Education (Ministero dell'Istruzione e del Merito). The curriculum is designed for 6-year-old children in their first year of primary school.

**Reference Document**: [DM 254/2012 - Official Curriculum Guidelines](https://www.mim.gov.it/documents/20182/51310/DM+254_2012.pdf)

### Weekly Schedule

Total recommended hours: **24-30 hours per week**

- Italian: 8-10 hours
- Mathematics: 6-7 hours
- Science: 2 hours
- History/Geography: 2-3 hours combined
- English: 1-2 hours
- Art: 1-2 hours
- Music: 1-2 hours
- Physical Education: 2 hours
- Civic Education: Integrated across subjects

### End of Year Expectations

By the end of first grade, children should be able to:
- ✓ Read simple texts in block capitals
- ✓ Write simple sentences independently
- ✓ Count, read, and write numbers to 20
- ✓ Add and subtract within 20
- ✓ Follow multi-step instructions
- ✓ Share experiences in complete sentences
- ✓ Recognize basic shapes and patterns
- ✓ Understand time sequences
- ✓ Know basic English greetings and numbers
- ✓ Participate respectfully in group activities

## 🛠️ Technology Stack

- **React 18**: Modern UI framework
- **Vite**: Fast build tool and development server
- **CSS3**: Custom styling with gradients and animations
- **LocalStorage**: Progress persistence

## 📁 Project Structure

```
Italian-Curriculum-/
├── src/
│   ├── components/
│   │   ├── Dashboard.jsx          # Subject overview grid
│   │   ├── SubjectDetail.jsx      # Detailed subject view
│   │   ├── ProgressTracker.jsx    # Student progress tracking
│   │   └── Tips.jsx               # Resources and guidance
│   ├── data/
│   │   └── curriculum.js          # Complete curriculum data
│   ├── styles/
│   │   └── App.css               # Application styles
│   ├── App.jsx                    # Main application component
│   └── main.jsx                   # Application entry point
├── index.html                     # HTML template
├── package.json                   # Dependencies and scripts
└── vite.config.js                # Vite configuration
```

## 🎨 Customization

### Adding Custom Activities

Edit `src/data/curriculum.js` to add your own activities:

```javascript
activities: [
  'Your custom activity here',
  // ... more activities
]
```

### Modifying Subjects

Each subject in `curriculum.js` can be customized with:
- Custom icons (emoji)
- Color themes
- Additional objectives
- Supplementary activities

## 💡 Homeschooling Tips

The platform includes expert guidance for successful homeschooling:

- **Keep sessions short**: 15-30 minutes for 6-year-olds
- **Make it hands-on**: Use real objects, toys, and games
- **Be patient**: Learning takes time
- **Daily practice**: Little and often beats long sessions
- **Celebrate progress**: Every small step counts
- **Mix subjects**: Variety keeps engagement high
- **Use Italian resources**: Books, songs, and media in Italian
- **Connect to real life**: Apply learning to everyday situations

## 🌍 Language Support

The platform is designed for:
- English-speaking parents teaching Italian curriculum
- Bilingual families
- International schools following Italian standards
- Italian families abroad maintaining curriculum alignment

All subjects display both English and Italian names for easy reference.

## 📊 Assessment Approach

Following Italian first-grade standards:
- No numerical grades
- Descriptive evaluations
- Observation-based assessment
- Focus on progress, not perfection

## 🤝 Contributing

Contributions are welcome! Areas for enhancement:
- Additional subjects or grade levels
- Printable worksheets
- Interactive exercises
- Multi-language support
- Parent dashboard features

## 📝 License

MIT License - feel free to use and modify for your homeschooling needs.

## 🆘 Support

For questions about:
- **The Platform**: Open an issue in this repository
- **Italian Curriculum**: Consult the official MIM documentation
- **Homeschooling**: Connect with Italian homeschooling communities

## 🙏 Acknowledgments

- Italian Ministry of Education (MIM) for curriculum guidelines
- Homeschooling families for practical insights
- Italian educational resources and materials

## 🔗 Resources

- [Italian Ministry of Education](https://www.miur.gov.it/)
- [Official Curriculum Guidelines (PDF)](https://www.mim.gov.it/documents/20182/51310/DM+254_2012.pdf)
- Italian Homeschooling Communities
- Italian Language Learning Resources

---

**Remember**: Every child learns at their own pace. This platform is a guide to help you provide quality Italian education at home. Focus on building confidence and a love of learning! 🌟
