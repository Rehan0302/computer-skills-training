import { Module } from '../App';

// New modules to add to the platform
export const cloudModule: Module = {
  id: 'cloud',
  title: 'Cloud Computing & Storage',
  description: 'Understand cloud services and online file storage',
  icon: 'Cloud',
  lessons: [
    {
      id: 'cloud-1',
      title: 'Introduction to Cloud Computing',
      content: `
        <h3>What is Cloud Computing?</h3>
        <p>Cloud computing means storing and accessing data and programs over the internet instead of on your computer's hard drive.</p>
        <p><strong>Why Use Cloud Services?</strong></p>
        <ul>
          <li><strong>Access Anywhere:</strong> Access your files from any device with internet</li>
          <li><strong>Automatic Backup:</strong> Files are automatically saved and backed up</li>
          <li><strong>Easy Sharing:</strong> Share files with others easily</li>
          <li><strong>No Storage Limits:</strong> Don't worry about running out of space on your device</li>
          <li><strong>Collaboration:</strong> Multiple people can work on the same document</li>
        </ul>
        <p><strong>Common Cloud Services:</strong></p>
        <ul>
          <li><strong>Google Drive:</strong> 15GB free storage, works with Google Docs, Sheets, Slides</li>
          <li><strong>Microsoft OneDrive:</strong> 5GB free, integrated with Windows and Office</li>
          <li><strong>Dropbox:</strong> 2GB free, simple file syncing</li>
          <li><strong>iCloud:</strong> 5GB free, for Apple devices</li>
        </ul>
      `,
      exercises: [
        {
          id: 'cloud-1-q1',
          question: 'What is the main benefit of cloud storage?',
          type: 'multiple-choice',
          options: [
            'It makes your computer faster',
            'You can access files from anywhere with internet',
            'It deletes old files automatically',
            'It costs nothing',
          ],
          correctAnswer: 1,
        },
        {
          id: 'cloud-1-q2',
          question: 'Cloud storage requires an internet connection to access your files.',
          type: 'true-false',
          correctAnswer: 'true',
        },
        {
          id: 'cloud-1-q3',
          question: 'Which cloud service offers the most free storage?',
          type: 'multiple-choice',
          options: [
            'Dropbox (2GB)',
            'Google Drive (15GB)',
            'OneDrive (5GB)',
            'iCloud (5GB)',
          ],
          correctAnswer: 1,
        },
      ],
      resources: {
        websites: [
          {
            name: 'Google Drive',
            url: 'https://drive.google.com',
            description: 'Free cloud storage from Google with 15GB free space',
          },
          {
            name: 'Microsoft OneDrive',
            url: 'https://onedrive.live.com',
            description: 'Cloud storage integrated with Windows and Office',
          },
        ],
      },
    },
  ],
};

export const paintModule: Module = {
  id: 'paint',
  title: 'MS Paint & Digital Art',
  description: 'Learn digital drawing and image editing basics',
  icon: 'Paintbrush',
  lessons: [
    {
      id: 'paint-1',
      title: 'Getting Started with MS Paint',
      content: `
        <h3>Introduction to Microsoft Paint</h3>
        <p><strong>What is MS Paint?</strong></p>
        <ul>
          <li>Free drawing and image editing program</li>
          <li>Comes built-in with Windows</li>
          <li>Perfect for beginners learning digital art</li>
          <li>Great for simple edits, diagrams, and fun drawings</li>
        </ul>
        <p><strong>Opening MS Paint:</strong></p>
        <ul>
          <li><strong>Method 1:</strong> Click Start → Type "Paint" → Click Paint app</li>
          <li><strong>Method 2:</strong> Press Windows + R → Type "mspaint" → Enter</li>
          <li><strong>Method 3:</strong> Search "Paint" in Windows Search</li>
        </ul>
      `,
      exercises: [
        {
          id: 'paint-1-q1',
          question: 'How do you open MS Paint quickly?',
          type: 'multiple-choice',
          options: [
            'Open Control Panel',
            'Windows + R, type "mspaint"',
            'Right-click desktop',
            'Open Task Manager',
          ],
          correctAnswer: 1,
        },
        {
          id: 'paint-1-q2',
          question: 'PNG format supports transparent backgrounds.',
          type: 'true-false',
          correctAnswer: 'true',
        },
        {
          id: 'paint-1-q3',
          question: 'Which file format is best for photographs?',
          type: 'multiple-choice',
          options: ['BMP', 'GIF', 'JPEG', 'TXT'],
          correctAnswer: 2,
        },
      ],
    },
  ],
};
