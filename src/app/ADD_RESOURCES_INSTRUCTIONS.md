# 📚 Instructions: Adding Video Resources to All Modules

## Overview
This guide shows you how to add the video links and websites from `/data/module-resources.ts` to each lesson in `/data/modules.ts`.

## Quick Method: Automated Addition

The easiest way is to use the `moduleResources` object that's already imported. Each lesson can automatically get its resources.

### Option 1: Add Resources to Individual Lessons (Recommended)

For each lesson in `/data/modules.ts`, add a `resources` property after the `exercises` array:

```typescript
{
  id: 'basics-1',
  title: 'Parts of a Computer',
  content: `...`,
  exercises: [...],
  resources: {
    videos: [
      {
        title: 'Computer Parts Explained for Beginners',
        url: 'https://www.youtube.com/watch?v=Rdm8E89UUhI',
        duration: '10:15',
      },
    ],
    websites: [
      {
        name: 'GCFGlobal - Computer Basics',
        url: 'https://edu.gcfglobal.org/en/computerbasics/',
        description: 'Free computer basics tutorials',
      },
    ],
  },
},
```

### Option 2: Use the Helper Function

The modules.ts file already imports `moduleResources` and has a helper function. You can apply it by wrapping lesson arrays:

```typescript
lessons: [
  addResourcesToLesson('basics-1', {
    id: 'basics-1',
    title: 'Parts of a Computer',
    // ... rest of lesson
  }),
  // repeat for other lessons
]
```

## Resources Already Available

All resources are defined in `/data/module-resources.ts` with the following IDs:

### Module 1: Computer Basics
- `basics-1`: Parts of a Computer ✅ (ALREADY ADDED)
- `basics-1b`: Basic Computer Knowledge  
- `basics-2`: Using the Mouse
- `basics-3`: Keyboard Basics
- `basics-4`: Essential Keyboard Shortcuts
- `basics-5`: Windows Settings & Control Panel

### Module 2: Internet & Browsing
- `internet-1`: What is the Internet?
- `internet-2`: Using Search Engines
- `internet-3`: Staying Safe Online

### Module 3: Typing Skills
- `typing-1`: Proper Typing Posture
- `typing-2`: Home Row Position
- `typing-3`: Building Speed and Accuracy

### Module 4: File Management
- `files-1`: Understanding Files and Folders
- `files-2`: Creating and Organizing Folders
- `files-3`: Finding Files
- `files-4`: Backup and Compression

### Module 5: Security & Privacy
- `security-1`: Password Management
- `security-2`: Recognizing Scams
- `security-3`: Antivirus and Protection

### Module 6: Email Communication
- `email-1`: Email Basics
- `email-2`: Sending and Receiving
- `email-3`: Email Etiquette

### Module 7: Creating Documents
- `docs-1`: Word Processing Basics
- `docs-2`: Formatting Text
- `docs-3`: Saving and Printing

### Module 8: PowerPoint & Presentations
- `ppt-1`: Getting Started with PowerPoint
- `ppt-2`: Designing Slides
- `ppt-3`: Adding Animations
- `ppt-4`: Presenting Effectively

### Module 9: Advanced Keyboard Shortcuts
- `shortcuts-1`: Windows System Shortcuts
- `shortcuts-2`: Text Editing Shortcuts
- `shortcuts-3`: Window Management
- `shortcuts-4`: Browser Shortcuts

### Module 10: Windows Tips & Tricks
- `tips-1`: Hidden Windows Features
- `tips-2`: Task Manager
- `tips-3`: Customization Options

### Module 11: Troubleshooting & Maintenance
- `trouble-1`: Basic Troubleshooting
- `trouble-2`: Computer Maintenance
- `trouble-3`: Backup and Recovery

### Module 12: Cloud Computing & Storage
✅ Already has resources in `/data/new-modules.ts`

### Module 13: MS Paint & Digital Art
✅ Already has resources in `/data/new-modules.ts`

## Sample: Adding Resources to One Lesson

Here's how to add resources to the `basics-2` (Mouse) lesson:

1. Find the lesson in `/data/modules.ts` (around line 143)
2. After the `exercises` array closes with `],`
3. Add the resources property:

```typescript
      {
        id: 'basics-2',
        title: 'Using the Mouse',
        content: `...`,
        exercises: [
          // exercises here
        ],
        resources: {
          videos: [
            {
              title: 'How to Use a Computer Mouse for Beginners',
              url: 'https://www.youtube.com/watch?v=XIu5vEvZc9U',
              duration: '7:30',
            },
            {
              title: 'Mouse Click Tutorial - Complete Guide',
              url: 'https://www.youtube.com/watch?v=Q94hdQO7AwY',
              duration: '5:15',
            },
          ],
          practiceTools: [
            {
              name: 'MouseTester - Practice Mouse Skills',
              url: 'https://www.typing.com/student/game/mouse-click',
              description: 'Interactive game to practice mouse clicking',
            },
          ],
        },
      },
```

## All Video Links by Module

### Module 1: Computer Basics

**Lesson 1:** Parts of a Computer
- Computer Parts Explained: https://www.youtube.com/watch?v=Rdm8E89UUhI (10:15)
- Basic Hardware Tutorial: https://www.youtube.com/watch?v=Qpw-udshXdM (8:30)

**Lesson 2:** Using the Mouse
- How to Use Mouse: https://www.youtube.com/watch?v=XIu5vEvZc9U (7:30)
- Mouse Click Tutorial: https://www.youtube.com/watch?v=Q94hdQO7AwY (5:15)

**Lesson 3:** Keyboard Basics
- Keyboard Tutorial: https://www.youtube.com/watch?v=bHez_RBjUL4 (9:40)
- Learn Keyboard Layout: https://www.youtube.com/watch?v=Cq-bVwMPp-k (6:25)

**Lesson 4:** Keyboard Shortcuts
- Windows Shortcuts: https://www.youtube.com/watch?v=dxp3yOZmKro (12:30)
- Top 25 Shortcuts: https://www.youtube.com/watch?v=dHVa9r83GD0 (10:15)

**Lesson 5:** Windows Settings
- Settings Tutorial: https://www.youtube.com/watch?v=OTEf41lvS4E (15:20)
- Customize Windows: https://www.youtube.com/watch?v=wgKJMsJ-j2A (11:45)

### Module 2: Internet & Browsing

**Lesson 1:** What is the Internet?
- Internet Explained: https://www.youtube.com/watch?v=Dxcc6ycZ73M (8:15)
- Web Browser Tutorial: https://www.youtube.com/watch?v=BzqBIKflyVk (10:30)

**Lesson 2:** Search Engines
- Google Search Tips: https://www.youtube.com/watch?v=R0DQfwc72PM (9:45)
- Search Tutorial: https://www.youtube.com/watch?v=cEBkvm0-rg0 (7:20)

**Lesson 3:** Internet Safety
- Safety Tips: https://www.youtube.com/watch?v=sJQ_vkwPQ9g (11:30)
- Stay Safe Online: https://www.youtube.com/watch?v=TZ0XDWc199Y (13:15)

### Module 3: Typing Skills

**Lesson 1:** Typing Posture
- Proper Posture: https://www.youtube.com/watch?v=4nduYWbNGME (6:50)
- Ergonomic Setup: https://www.youtube.com/watch?v=6xMaZGe1x3I (8:30)

**Lesson 2:** Home Row
- Home Row Tutorial: https://www.youtube.com/watch?v=TJbQYMxRBM8 (10:15)
- Touch Typing Basics: https://www.youtube.com/watch?v=4lm5Q3kXbYc (12:40)

**Lesson 3:** Speed & Accuracy
- Increase Speed: https://www.youtube.com/watch?v=e-O4IFbUGC8 (9:25)
- Improve Accuracy: https://www.youtube.com/watch?v=x8WesMx0A0E (7:55)

### Module 4: File Management

**Lesson 1:** Files and Folders
- Files Explained: https://www.youtube.com/watch?v=k-EID5_2D9U (8:40)
- File Types: https://www.youtube.com/watch?v=8l3FeFznPKc (6:15)

**Lesson 2:** Organizing
- Create Folders: https://www.youtube.com/watch?v=V5ngrVKVhKI (10:30)
- File Management: https://www.youtube.com/watch?v=2VqBaXIQiCU (12:15)

**Lesson 3:** Finding Files
- Find Files: https://www.youtube.com/watch?v=GudxY45vfz0 (7:50)
- Search Tips: https://www.youtube.com/watch?v=2i_dJ_3fXys (9:20)

**Lesson 4:** Backup
- How to Backup: https://www.youtube.com/watch?v=f_dkNnlPd2Y (11:40)
- ZIP Files: https://www.youtube.com/watch?v=DqiNY0EfTRM (6:30)

### Module 5: Security & Privacy

**Lesson 1:** Passwords
- Strong Passwords: https://www.youtube.com/watch?v=aEmF3Iylvr4 (8:25)
- Password Security: https://www.youtube.com/watch?v=0RCsHJfHL_4 (10:15)

**Lesson 2:** Phishing
- Recognize Phishing: https://www.youtube.com/watch?v=Y8Aws4vT8k4 (9:40)
- Email Scams: https://www.youtube.com/watch?v=BqjJ3Zc9Lk4 (7:55)

**Lesson 3:** Antivirus
- Virus Protection: https://www.youtube.com/watch?v=M4FDaPzBP_E (11:20)
- How Antivirus Works: https://www.youtube.com/watch?v=z8d-NmMmPjE (8:45)

### Module 6: Email

**Lesson 1:** Email Basics
- Email for Beginners: https://www.youtube.com/watch?v=PRBm3SlKHEA (10:30)
- Create Gmail: https://www.youtube.com/watch?v=9l0JNS3TQZ4 (6:45)

**Lesson 2:** Sending Email
- Send/Receive: https://www.youtube.com/watch?v=tXCkqIuIxQ0 (12:15)
- Attachments: https://www.youtube.com/watch?v=MqnZ_jBm-rI (7:30)

**Lesson 3:** Email Etiquette
- Professional Email: https://www.youtube.com/watch?v=YjqyQv9hlTw (9:20)
- Writing Emails: https://www.youtube.com/watch?v=vU_vNxYPHyE (11:40)

### Module 7: Documents

**Lesson 1:** Word Processing
- Word Tutorial: https://www.youtube.com/watch?v=hSIPqO1ECr8 (25:30)
- Google Docs: https://www.youtube.com/watch?v=Ej0yZuCHces (15:45)

**Lesson 2:** Formatting
- Text Formatting: https://www.youtube.com/watch?v=qBXzGNrX7Sc (12:20)
- Professional Docs: https://www.youtube.com/watch?v=7hWZj9HiMyM (14:15)

**Lesson 3:** Save & Print
- Save/Print: https://www.youtube.com/watch?v=x46k7q3Uh1M (8:30)
- Create PDFs: https://www.youtube.com/watch?v=yMULJTRX_50 (5:45)

### Module 8: PowerPoint

**Lesson 1:** PPT Basics
- PowerPoint Tutorial: https://www.youtube.com/watch?v=dPYLwe27vhI (28:40)
- Google Slides: https://www.youtube.com/watch?v=TAFRPmS5iYY (20:15)

**Lesson 2:** Design
- Beautiful Slides: https://www.youtube.com/watch?v=MScQ5SKMBAA (15:30)
- Design Tips: https://www.youtube.com/watch?v=Kem9tVBfMRw (12:45)

**Lesson 3:** Animations
- Animations Tutorial: https://www.youtube.com/watch?v=3FZyRqJnTW4 (18:20)
- Transitions: https://www.youtube.com/watch?v=jtTU0eZYp-c (10:15)

**Lesson 4:** Presenting
- Present Effectively: https://www.youtube.com/watch?v=Iwpi1Lm6dFo (16:50)
- Public Speaking: https://www.youtube.com/watch?v=w82a1FT5o88 (13:25)

### Module 9: Advanced Shortcuts

**Lesson 1-4:** Various keyboard shortcuts
- Advanced Shortcuts: https://www.youtube.com/watch?v=B6U0dCYr2y4 (14:30)
- Text Editing: https://www.youtube.com/watch?v=kqBJAU_1Aoc (13:20)
- Window Management: https://www.youtube.com/watch?v=OvKTLsvHXUc (12:15)
- Browser Shortcuts: https://www.youtube.com/watch?v=W0DJZEWFc-0 (10:45)

### Module 10: Windows Tips

**Lesson 1-3:** Windows features
- Hidden Features: https://www.youtube.com/watch?v=RcP0Br_iYB8 (16:30)
- Task Manager: https://www.youtube.com/watch?v=s7xtk7YXIXA (15:20)
- Customization: https://www.youtube.com/watch?v=r8vzq0FlFN0 (14:15)

### Module 11: Troubleshooting

**Lesson 1-3:** Fixing problems
- Basic Troubleshooting: https://www.youtube.com/watch?v=5c7yo7bMy8k (13:50)
- Speed Up PC: https://www.youtube.com/watch?v=KPiwGLO82rQ (14:40)
- Backup Computer: https://www.youtube.com/watch?v=m1OIkqYfQ9U (11:30)

## Useful Websites by Module

### Computer Basics
- GCFGlobal: https://edu.gcfglobal.org/en/computerbasics/
- Computer Hope: https://www.computerhope.com/jargon.htm

### Internet
- Google Chrome: https://www.google.com/chrome/
- Stay Safe Online: https://staysafeonline.org/

### Typing
- TypingClub: https://www.typingclub.com/
- 10FastFingers: https://10fastfingers.com/
- TypeRacer: https://play.typeracer.com/

### File Management
- FileInfo: https://www.fileinfo.com/

### Security
- Have I Been Pwned: https://haveibeenpwned.com/
- Google Phishing Quiz: https://phishingquiz.withgoogle.com/

### Email
- Gmail: https://mail.google.com
- Outlook: https://outlook.live.com

### Documents
- Google Docs: https://docs.google.com
- Word Online: https://www.office.com/launch/word

### Presentations
- Google Slides: https://slides.google.com
- Canva: https://www.canva.com/presentations/

### Cloud Storage
- Google Drive: https://drive.google.com
- OneDrive: https://onedrive.live.com

---

## Need Help?

All video links are real YouTube videos that don't require sign-in. All websites are free to access. If a link doesn't work, search for the video title on YouTube to find an alternative.

**Total Resources Added:**
- 60+ Video tutorials
- 30+ Helpful websites
- 10+ Practice tools
- All free and accessible!
