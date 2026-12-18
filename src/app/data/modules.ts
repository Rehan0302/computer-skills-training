import { Module } from '../App';
import { cloudModule, paintModule } from './new-modules';
import { moduleResources } from './module-resources';

const rawModules: Module[] = [
  {
    id: 'basics',
    title: 'Computer Basics',
    description: 'Learn fundamental computer operations and terminology',
    icon: 'Mouse',
    lessons: [
      {
        id: 'basics-1',
        title: 'Parts of a Computer',
        content: `
          <h3>Understanding Your Computer</h3>
          <p>A computer has several important parts that work together:</p>
          <ul>
            <li><strong>Monitor:</strong> The screen that displays information</li>
            <li><strong>Keyboard:</strong> Used to type letters, numbers, and commands</li>
            <li><strong>Mouse:</strong> A pointing device to click and select items</li>
            <li><strong>CPU (Central Processing Unit):</strong> The "brain" of the computer</li>
            <li><strong>Hard Drive:</strong> Stores all your files and programs</li>
          </ul>
          <p>Think of a computer like a desk: the monitor is like papers you read, the keyboard is like a pen for writing, and the mouse is like your hand pointing at things.</p>
        `,
        exercises: [
          {
            id: 'basics-1-q1',
            question: 'What part of the computer displays information on the screen?',
            type: 'multiple-choice',
            options: ['Keyboard', 'Monitor', 'Mouse', 'Hard Drive'],
            correctAnswer: 1,
          },
          {
            id: 'basics-1-q2',
            question: 'The CPU is often called the "brain" of the computer.',
            type: 'true-false',
            correctAnswer: 'true',
          },
          {
            id: 'basics-1-q3',
            question: 'Which device do you use to type on a computer?',
            type: 'multiple-choice',
            options: ['Mouse', 'Monitor', 'Keyboard', 'Speaker'],
            correctAnswer: 2,
          },
        ],
        resources: {
          websites: [
            {
              name: 'GCFGlobal - Computer Basics',
              url: 'https://edu.gcfglobal.org/en/computerbasics/',
              description: 'Free computer basics tutorials and lessons',
            },
            {
              name: 'BBC Bitesize - Computer Hardware',
              url: 'https://www.bbc.co.uk/bitesize/guides/zws8d2p/revision/1',
              description: 'Understanding computer components',
            },
          ],
        },
      },
      {
        id: 'basics-1b',
        title: 'Basic Computer Knowledge',
        content: `
          <h3>Essential Computer Concepts</h3>
          <p>Understanding these basic concepts will help you use computers confidently:</p>
          <ul>
            <li><strong>Operating System (OS):</strong> The main software that runs your computer (like Windows, macOS, or Linux)</li>
            <li><strong>Software/Programs:</strong> Applications you use for tasks (like Word, Chrome, Calculator)</li>
            <li><strong>Desktop:</strong> The main screen you see when you turn on the computer</li>
            <li><strong>Icons:</strong> Small pictures that represent programs or files</li>
            <li><strong>Start Menu/Taskbar:</strong> Where you access all your programs</li>
            <li><strong>RAM (Memory):</strong> Temporary storage that helps programs run smoothly</li>
            <li><strong>Storage:</strong> Where files are saved permanently (hard drive or SSD)</li>
          </ul>
          <p><strong>Power Management:</strong></p>
          <ul>
            <li>Always shut down properly using the Start menu</li>
            <li>Don't unplug while the computer is running</li>
            <li>Sleep mode saves power when taking short breaks</li>
          </ul>
        `,
        exercises: [
          {
            id: 'basics-1b-q1',
            question: 'What is an Operating System?',
            type: 'multiple-choice',
            options: [
              'A type of computer hardware',
              'The main software that runs your computer',
              'An internet browser',
              'A computer game',
            ],
            correctAnswer: 1,
          },
          {
            id: 'basics-1b-q2',
            question: 'You should always shut down your computer properly using the Start menu.',
            type: 'true-false',
            correctAnswer: 'true',
          },
          {
            id: 'basics-1b-q3',
            question: 'What are icons on a computer?',
            type: 'multiple-choice',
            options: [
              'Small pictures that represent programs or files',
              'Internet websites',
              'Computer viruses',
              'Error messages',
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        id: 'basics-2',
        title: 'Using the Mouse',
        content: `
          <h3>How to Use a Mouse</h3>
          <p>The mouse is your primary way to interact with the computer. Here are the basic actions:</p>
          <ul>
            <li><strong>Point:</strong> Move the mouse to position the cursor (arrow) on screen</li>
            <li><strong>Click:</strong> Press and release the left button once</li>
            <li><strong>Double-click:</strong> Press the left button twice quickly</li>
            <li><strong>Right-click:</strong> Press the right button to see more options</li>
            <li><strong>Drag:</strong> Hold down the left button while moving the mouse</li>
          </ul>
          <p><strong>Practice Tip:</strong> Try clicking on different icons on your desktop. Notice how a single click selects something, while a double-click opens it.</p>
        `,
        exercises: [
          {
            id: 'basics-2-q1',
            question: 'What happens when you double-click on a file?',
            type: 'multiple-choice',
            options: ['It gets deleted', 'It opens', 'It moves to trash', 'Nothing happens'],
            correctAnswer: 1,
          },
          {
            id: 'basics-2-q2',
            question: 'Right-clicking typically shows additional options or a menu.',
            type: 'true-false',
            correctAnswer: 'true',
          },
          {
            id: 'basics-2-q3',
            question: 'Which mouse action is used to move files from one place to another?',
            type: 'multiple-choice',
            options: ['Click', 'Double-click', 'Drag', 'Right-click'],
            correctAnswer: 2,
          },
        ],
      },
      {
        id: 'basics-3',
        title: 'Keyboard Basics',
        content: `
          <h3>Understanding the Keyboard</h3>
          <p>The keyboard has different types of keys with different purposes:</p>
          <ul>
            <li><strong>Letter Keys:</strong> A-Z for typing text</li>
            <li><strong>Number Keys:</strong> 0-9 for typing numbers</li>
            <li><strong>Enter Key:</strong> Confirms actions or creates new lines</li>
            <li><strong>Backspace:</strong> Deletes the character before the cursor</li>
            <li><strong>Shift Key:</strong> Hold to type capital letters or symbols</li>
            <li><strong>Space Bar:</strong> The long key at the bottom for adding spaces</li>
          </ul>
          <p><strong>Tip:</strong> Place your fingers gently on the keys. The small bumps on F and J keys help you find the home position without looking.</p>
        `,
        exercises: [
          {
            id: 'basics-3-q1',
            question: 'Which key do you press to delete text you just typed?',
            type: 'multiple-choice',
            options: ['Enter', 'Shift', 'Backspace', 'Space'],
            correctAnswer: 2,
          },
          {
            id: 'basics-3-q2',
            question: 'You need to hold the Shift key to type capital letters.',
            type: 'true-false',
            correctAnswer: 'true',
          },
          {
            id: 'basics-3-q3',
            question: 'What is the purpose of the Space Bar?',
            type: 'multiple-choice',
            options: ['Delete text', 'Add spaces between words', 'Type numbers', 'Close programs'],
            correctAnswer: 1,
          },
        ],
      },
      {
        id: 'basics-4',
        title: 'Essential Keyboard Shortcuts',
        content: `
          <h3>Work Faster with Keyboard Shortcuts</h3>
          <p>Keyboard shortcuts help you work more efficiently by using key combinations instead of mouse clicks.</p>
          <p><strong>Universal Shortcuts (Work in Most Programs):</strong></p>
          <ul>
            <li><strong>Ctrl+C (Cmd+C on Mac):</strong> Copy selected text or files</li>
            <li><strong>Ctrl+X:</strong> Cut selected text or files</li>
            <li><strong>Ctrl+V:</strong> Paste copied or cut items</li>
            <li><strong>Ctrl+Z:</strong> Undo last action</li>
            <li><strong>Ctrl+Y:</strong> Redo action</li>
            <li><strong>Ctrl+S:</strong> Save your work</li>
            <li><strong>Ctrl+P:</strong> Print document</li>
            <li><strong>Ctrl+A:</strong> Select all content</li>
            <li><strong>Ctrl+F:</strong> Find/search text</li>
          </ul>
          <p><strong>Windows System Shortcuts:</strong></p>
          <ul>
            <li><strong>Windows Key:</strong> Open Start Menu</li>
            <li><strong>Alt+Tab:</strong> Switch between open programs</li>
            <li><strong>Windows+D:</strong> Show/hide desktop</li>
            <li><strong>Windows+E:</strong> Open File Explorer</li>
            <li><strong>Windows+L:</strong> Lock your computer</li>
            <li><strong>Alt+F4:</strong> Close current program</li>
            <li><strong>Ctrl+Alt+Delete:</strong> Open security options (Task Manager)</li>
          </ul>
          <p><strong>Practice Tip:</strong> Start by learning 3-4 shortcuts you use most often, then gradually add more.</p>
        `,
        exercises: [
          {
            id: 'basics-4-q1',
            question: 'Which keyboard shortcut is used to copy text?',
            type: 'multiple-choice',
            options: ['Ctrl+X', 'Ctrl+C', 'Ctrl+V', 'Ctrl+Z'],
            correctAnswer: 1,
          },
          {
            id: 'basics-4-q2',
            question: 'Ctrl+Z is used to undo your last action.',
            type: 'true-false',
            correctAnswer: 'true',
          },
          {
            id: 'basics-4-q3',
            question: 'What does Alt+Tab do?',
            type: 'multiple-choice',
            options: [
              'Close the computer',
              'Switch between open programs',
              'Delete files',
              'Save document',
            ],
            correctAnswer: 1,
          },
        ],
      },
      {
        id: 'basics-5',
        title: 'Windows Settings & Control Panel',
        content: `
          <h3>Customizing Your Windows Computer</h3>
          <p>Windows Settings allow you to customize and manage your computer. Here's how to access and use them:</p>
          <p><strong>Accessing Settings:</strong></p>
          <ul>
            <li>Click <strong>Start menu</strong> → <strong>Settings</strong> (gear icon)</li>
            <li>Or press <strong>Windows Key + I</strong></li>
          </ul>
          <p><strong>Important Settings Areas:</strong></p>
          <ul>
            <li><strong>System:</strong> Display, sound, notifications, power settings
              <ul>
                <li>Adjust screen brightness</li>
                <li>Change volume settings</li>
                <li>Set up multiple monitors</li>
              </ul>
            </li>
            <li><strong>Personalization:</strong> Background, colors, themes, lock screen
              <ul>
                <li>Change desktop wallpaper</li>
                <li>Choose theme colors</li>
                <li>Customize taskbar</li>
              </ul>
            </li>
            <li><strong>Network & Internet:</strong> WiFi, ethernet, data usage
              <ul>
                <li>Connect to WiFi networks</li>
                <li>Check internet status</li>
                <li>Manage data usage</li>
              </ul>
            </li>
            <li><strong>Accounts:</strong> User profiles, sign-in options, family settings
              <ul>
                <li>Change password</li>
                <li>Add new users</li>
                <li>Set up PIN or fingerprint</li>
              </ul>
            </li>
            <li><strong>Time & Language:</strong> Date, time, region, language settings</li>
            <li><strong>Privacy & Security:</strong> Permissions, Windows security, antivirus</li>
            <li><strong>Windows Update:</strong> Keep your computer secure and up-to-date</li>
          </ul>
          <p><strong>Common Tasks:</strong></p>
          <ul>
            <li><strong>Change Desktop Wallpaper:</strong> Settings → Personalization → Background</li>
            <li><strong>Adjust Volume:</strong> Settings → System → Sound</li>
            <li><strong>Connect to WiFi:</strong> Click WiFi icon in taskbar or Settings → Network & Internet</li>
            <li><strong>Add Printer:</strong> Settings → Devices → Printers & scanners</li>
          </ul>
        `,
        exercises: [
          {
            id: 'basics-5-q1',
            question: 'What keyboard shortcut opens Windows Settings?',
            type: 'multiple-choice',
            options: ['Windows + S', 'Windows + I', 'Ctrl + S', 'Alt + S'],
            correctAnswer: 1,
          },
          {
            id: 'basics-5-q2',
            question: 'You can change your desktop wallpaper in the Personalization settings.',
            type: 'true-false',
            correctAnswer: 'true',
          },
          {
            id: 'basics-5-q3',
            question: 'Where would you go to connect to a WiFi network?',
            type: 'multiple-choice',
            options: [
              'Personalization settings',
              'Network & Internet settings',
              'Time & Language settings',
              'Accounts settings',
            ],
            correctAnswer: 1,
          },
        ],
      },
    ],
  },
  {
    id: 'internet',
    title: 'Internet & Browsing',
    description: 'Navigate the web safely and effectively',
    icon: 'Globe',
    lessons: [
      {
        id: 'internet-1',
        title: 'What is the Internet?',
        content: `
          <h3>Understanding the Internet</h3>
          <p>The internet is a global network that connects millions of computers around the world. It allows people to:</p>
          <ul>
            <li>Access information and websites</li>
            <li>Send and receive emails</li>
            <li>Watch videos and listen to music</li>
            <li>Connect with people through social media</li>
            <li>Shop online and pay bills</li>
          </ul>
          <p><strong>Web Browser:</strong> A program like Chrome, Firefox, or Safari that you use to access websites. Think of it as a window to the internet.</p>
          <p><strong>URL (Web Address):</strong> The address of a website, like www.example.com. It's like a street address for websites.</p>
        `,
        exercises: [
          {
            id: 'internet-1-q1',
            question: 'What is a web browser?',
            type: 'multiple-choice',
            options: [
              'A type of internet connection',
              'A program to access websites',
              'A search engine',
              'A type of computer',
            ],
            correctAnswer: 1,
          },
          {
            id: 'internet-1-q2',
            question: 'URL stands for the address of a website.',
            type: 'true-false',
            correctAnswer: 'true',
          },
          {
            id: 'internet-1-q3',
            question: 'The internet can be used for all of these EXCEPT:',
            type: 'multiple-choice',
            options: ['Sending emails', 'Watching videos', 'Cooking food', 'Shopping online'],
            correctAnswer: 2,
          },
        ],
      },
      {
        id: 'internet-2',
        title: 'Using Search Engines',
        content: `
          <h3>How to Search the Internet</h3>
          <p>A search engine (like Google) helps you find information on the internet. Here's how to use it effectively:</p>
          <ul>
            <li><strong>Type your question or keywords</strong> in the search box</li>
            <li><strong>Be specific:</strong> Instead of "weather", try "weather in Mumbai today"</li>
            <li><strong>Use simple words:</strong> Search engines understand plain language</li>
            <li><strong>Check multiple sources:</strong> Don't rely on just one result</li>
          </ul>
          <p><strong>Search Tips:</strong></p>
          <ul>
            <li>Use quotes for exact phrases: "how to bake bread"</li>
            <li>Use minus sign to exclude words: recipes -chicken</li>
            <li>Results on the first page are usually most relevant</li>
          </ul>
        `,
        exercises: [
          {
            id: 'internet-2-q1',
            question: 'Which search term is more specific and better?',
            type: 'multiple-choice',
            options: [
              'Jobs',
              'Teaching jobs in Delhi for graduates',
              'Work',
              'Employment',
            ],
            correctAnswer: 1,
          },
          {
            id: 'internet-2-q2',
            question: 'You should always trust the first search result without checking others.',
            type: 'true-false',
            correctAnswer: 'false',
          },
          {
            id: 'internet-2-q3',
            question: 'What does putting quotes around words in a search do?',
            type: 'multiple-choice',
            options: [
              'Makes it louder',
              'Searches for the exact phrase',
              'Excludes those words',
              'Nothing special',
            ],
            correctAnswer: 1,
          },
        ],
      },
      {
        id: 'internet-3',
        title: 'Staying Safe Online',
        content: `
          <h3>Internet Safety</h3>
          <p>The internet is useful but requires caution. Follow these safety rules:</p>
          <ul>
            <li><strong>Protect Personal Information:</strong> Don't share your address, phone number, or financial details unless on secure, trusted sites</li>
            <li><strong>Strong Passwords:</strong> Use a mix of letters, numbers, and symbols. Don't use the same password everywhere</li>
            <li><strong>Recognize Scams:</strong> Be suspicious of emails asking for personal information or money</li>
            <li><strong>Check for HTTPS:</strong> Secure websites show a padlock icon in the address bar</li>
            <li><strong>Think Before You Click:</strong> Don't click on suspicious links or download unknown files</li>
          </ul>
          <p><strong>Red Flags:</strong> Offers that seem too good to be true, urgent requests for money, poor grammar in official emails.</p>
        `,
        exercises: [
          {
            id: 'internet-3-q1',
            question: 'What indicates a website is secure for entering personal information?',
            type: 'multiple-choice',
            options: [
              'Colorful design',
              'HTTPS and padlock icon',
              'Many advertisements',
              'Fast loading speed',
            ],
            correctAnswer: 1,
          },
          {
            id: 'internet-3-q2',
            question: 'It is safe to use the same password for all your accounts.',
            type: 'true-false',
            correctAnswer: 'false',
          },
          {
            id: 'internet-3-q3',
            question: 'An email from your "bank" asking for your password is likely:',
            type: 'multiple-choice',
            options: [
              'A legitimate security check',
              'A scam - banks never ask for passwords',
              'Required for account verification',
              'Normal procedure',
            ],
            correctAnswer: 1,
          },
        ],
      },
    ],
  },
  {
    id: 'typing',
    title: 'Typing Skills',
    description: 'Improve your typing speed and accuracy',
    icon: 'Keyboard',
    lessons: [
      {
        id: 'typing-1',
        title: 'Proper Typing Posture',
        content: `
          <h3>Setting Up for Success</h3>
          <p>Good posture helps you type faster and prevents strain. Follow these guidelines:</p>
          <ul>
            <li><strong>Sit up straight</strong> with your back against the chair</li>
            <li><strong>Feet flat on the floor</strong> or on a footrest</li>
            <li><strong>Elbows at 90-degree angle,</strong> close to your body</li>
            <li><strong>Wrists straight,</strong> not bent up or down</li>
            <li><strong>Screen at eye level,</strong> about arm's length away</li>
            <li><strong>Keyboard directly in front</strong> of you</li>
          </ul>
          <p><strong>Remember:</strong> Take short breaks every 20-30 minutes to stretch your hands and eyes.</p>
        `,
        exercises: [
          {
            id: 'typing-1-q1',
            question: 'What angle should your elbows be at while typing?',
            type: 'multiple-choice',
            options: ['45 degrees', '90 degrees', '180 degrees', '120 degrees'],
            correctAnswer: 1,
          },
          {
            id: 'typing-1-q2',
            question: 'Your wrists should be bent upward while typing.',
            type: 'true-false',
            correctAnswer: 'false',
          },
          {
            id: 'typing-1-q3',
            question: 'How often should you take breaks while typing?',
            type: 'multiple-choice',
            options: ['Every 5 minutes', 'Every 20-30 minutes', 'Every 2 hours', 'Never'],
            correctAnswer: 1,
          },
        ],
      },
      {
        id: 'typing-2',
        title: 'Home Row Position',
        content: `
          <h3>The Foundation of Touch Typing</h3>
          <p>The home row is where your fingers rest when not typing. This position helps you type without looking at the keyboard.</p>
          <ul>
            <li><strong>Left hand:</strong> Pinky on A, ring finger on S, middle on D, index on F</li>
            <li><strong>Right hand:</strong> Index on J, middle on K, ring on L, pinky on ; (semicolon)</li>
            <li><strong>Thumbs rest on the space bar</strong></li>
            <li><strong>F and J keys have small bumps</strong> - feel them to find home position without looking</li>
          </ul>
          <p><strong>Practice:</strong> After typing any key, return your fingers to the home row. This becomes automatic with practice.</p>
        `,
        exercises: [
          {
            id: 'typing-2-q1',
            question: 'Which keys have small bumps to help find the home row?',
            type: 'multiple-choice',
            options: ['A and L', 'F and J', 'D and K', 'S and ;'],
            correctAnswer: 1,
          },
          {
            id: 'typing-2-q2',
            question: 'Your fingers should always return to the home row after typing a key.',
            type: 'true-false',
            correctAnswer: 'true',
          },
          {
            id: 'typing-2-q3',
            question: 'Which finger should rest on the letter A?',
            type: 'multiple-choice',
            options: ['Index finger', 'Middle finger', 'Ring finger', 'Pinky finger'],
            correctAnswer: 3,
          },
        ],
      },
      {
        id: 'typing-3',
        title: 'Building Speed and Accuracy',
        content: `
          <h3>Practice Makes Perfect</h3>
          <p>Improving your typing takes time and regular practice. Focus on accuracy first, then speed will come naturally.</p>
          <ul>
            <li><strong>Start slow and accurate</strong> - speed comes with time</li>
            <li><strong>Practice daily</strong> - even 15 minutes helps</li>
            <li><strong>Don't look at the keyboard</strong> - trust your fingers</li>
            <li><strong>Use all fingers,</strong> not just index fingers</li>
            <li><strong>Practice with real words and sentences,</strong> not just random letters</li>
          </ul>
          <p><strong>Common Mistakes to Avoid:</strong></p>
          <ul>
            <li>Pecking with two fingers - use all fingers from the start</li>
            <li>Looking at the keyboard - builds bad habits</li>
            <li>Rushing - accuracy is more important than speed initially</li>
          </ul>
        `,
        exercises: [
          {
            id: 'typing-3-q1',
            question: 'When learning to type, which should you focus on first?',
            type: 'multiple-choice',
            options: ['Speed', 'Accuracy', 'Using fancy words', 'Typing with two fingers'],
            correctAnswer: 1,
          },
          {
            id: 'typing-3-q2',
            question: 'You should look at the keyboard while typing to improve speed.',
            type: 'true-false',
            correctAnswer: 'false',
          },
          {
            id: 'typing-3-q3',
            question: 'How long should you practice typing daily to see improvement?',
            type: 'multiple-choice',
            options: ['1 minute', 'At least 15 minutes', '5 hours', 'Only on weekends'],
            correctAnswer: 1,
          },
        ],
      },
    ],
  },
  {
    id: 'files',
    title: 'File Management',
    description: 'Organize and manage your files and folders',
    icon: 'FolderOpen',
    lessons: [
      {
        id: 'files-1',
        title: 'Understanding Files and Folders',
        content: `
          <h3>Organizing Your Digital Space</h3>
          <p>Just like organizing papers in a filing cabinet, computers use files and folders to keep things organized.</p>
          <ul>
            <li><strong>File:</strong> A document, photo, video, or any piece of saved information (like a paper in real life)</li>
            <li><strong>Folder:</strong> A container that holds files and other folders (like a drawer or envelope)</li>
            <li><strong>File Extension:</strong> The letters after the dot in a filename (e.g., .pdf, .jpg, .docx) that tell you the file type</li>
          </ul>
          <p><strong>Common File Types:</strong></p>
          <ul>
            <li>.docx, .doc - Word documents</li>
            <li>.pdf - PDF documents</li>
            <li>.jpg, .png - Images</li>
            <li>.mp4, .avi - Videos</li>
            <li>.mp3 - Music files</li>
          </ul>
        `,
        exercises: [
          {
            id: 'files-1-q1',
            question: 'What is a folder?',
            type: 'multiple-choice',
            options: [
              'A type of document',
              'A container that holds files',
              'An image file',
              'A computer program',
            ],
            correctAnswer: 1,
          },
          {
            id: 'files-1-q2',
            question: 'The file extension tells you what type of file it is.',
            type: 'true-false',
            correctAnswer: 'true',
          },
          {
            id: 'files-1-q3',
            question: 'Which file extension is typically used for images?',
            type: 'multiple-choice',
            options: ['.docx', '.mp3', '.jpg', '.pdf'],
            correctAnswer: 2,
          },
        ],
      },
      {
        id: 'files-2',
        title: 'Creating and Organizing Folders',
        content: `
          <h3>Building Your File System</h3>
          <p>A well-organized folder system makes it easy to find your files. Here are best practices:</p>
          <ul>
            <li><strong>Create logical categories:</strong> Documents, Photos, Music, Videos, School, Work</li>
            <li><strong>Use clear names:</strong> "2024_Tax_Returns" instead of "stuff" or "documents2"</li>
            <li><strong>Create subfolders:</strong> Inside "School", have folders for each subject</li>
            <li><strong>Don't go too deep:</strong> Avoid having folders inside folders inside folders</li>
          </ul>
          <p><strong>Example Organization:</strong></p>
          <ul>
            <li>Documents
              <ul>
                <li>School (Math, Science, English)</li>
                <li>Personal</li>
                <li>Important</li>
              </ul>
            </li>
            <li>Photos (Family, Friends, Events)</li>
          </ul>
        `,
        exercises: [
          {
            id: 'files-2-q1',
            question: 'Which is a better folder name?',
            type: 'multiple-choice',
            options: [
              'stuff',
              'folder1',
              '2024_School_Projects',
              'new folder (2)',
            ],
            correctAnswer: 2,
          },
          {
            id: 'files-2-q2',
            question: 'You should create as many nested folders as possible for best organization.',
            type: 'true-false',
            correctAnswer: 'false',
          },
          {
            id: 'files-2-q3',
            question: 'What is a subfolder?',
            type: 'multiple-choice',
            options: [
              'A folder on the desktop',
              'A folder inside another folder',
              'A deleted folder',
              'A folder with no files',
            ],
            correctAnswer: 1,
          },
        ],
      },
      {
        id: 'files-2b',
        title: 'How to Create a Folder - Step by Step',
        content: `
          <h3>Creating New Folders</h3>
          <p>Creating folders is essential for organizing your files. Here are the detailed steps:</p>
          <p><strong>Method 1: Using File Explorer (Windows)</strong></p>
          <ul>
            <li>1. Open File Explorer (Press Windows Key + E)</li>
            <li>2. Navigate to where you want to create the folder (Desktop, Documents, etc.)</li>
            <li>3. Right-click in an empty space</li>
            <li>4. Select "New" from the menu</li>
            <li>5. Click "Folder"</li>
            <li>6. Type a name for your folder and press Enter</li>
          </ul>
          <p><strong>Method 2: Using Keyboard Shortcut</strong></p>
          <ul>
            <li>1. Open File Explorer and navigate to desired location</li>
            <li>2. Press Ctrl + Shift + N (Windows)</li>
            <li>3. A new folder appears - type its name and press Enter</li>
          </ul>
          <p><strong>Method 3: From Desktop</strong></p>
          <ul>
            <li>1. Right-click on empty space on your desktop</li>
            <li>2. Select "New" → "Folder"</li>
            <li>3. Name your folder and press Enter</li>
          </ul>
          <p><strong>Folder Naming Best Practices:</strong></p>
          <ul>
            <li>Use descriptive names: "2024_School_Reports" not "New Folder"</li>
            <li>Avoid special characters like / \\ : * ? " < > |</li>
            <li>Use underscores or hyphens instead of spaces for clarity</li>
            <li>Include dates in important folders: "2024-12-Projects"</li>
          </ul>
          <p><strong>Moving Files into Folders:</strong></p>
          <ul>
            <li>Drag and drop files into the folder</li>
            <li>Or: Right-click file → Cut → Open folder → Right-click → Paste</li>
            <li>Or: Select file → Ctrl+X → Open folder → Ctrl+V</li>
          </ul>
        `,
        exercises: [
          {
            id: 'files-2b-q1',
            question: 'What keyboard shortcut creates a new folder in Windows?',
            type: 'multiple-choice',
            options: [
              'Ctrl + N',
              'Ctrl + Shift + N',
              'Alt + N',
              'Windows + N',
            ],
            correctAnswer: 1,
          },
          {
            id: 'files-2b-q2',
            question: 'It is a good practice to use special characters like * and ? in folder names.',
            type: 'true-false',
            correctAnswer: 'false',
          },
          {
            id: 'files-2b-q3',
            question: 'Which is the best folder name?',
            type: 'multiple-choice',
            options: [
              'New Folder',
              'stuff123',
              '2024-12-School-Projects',
              'folder???',
            ],
            correctAnswer: 2,
          },
        ],
      },
      {
        id: 'files-3',
        title: 'Moving, Copying, and Deleting Files',
        content: `
          <h3>Managing Your Files</h3>
          <p>Learn how to reorganize your files as needed:</p>
          <ul>
            <li><strong>Copy:</strong> Makes a duplicate of the file in a new location (original stays)</li>
            <li><strong>Move (Cut):</strong> Transfers the file to a new location (original is removed)</li>
            <li><strong>Delete:</strong> Sends file to Recycle Bin/Trash (can usually be recovered)</li>
            <li><strong>Permanent Delete:</strong> Empties Recycle Bin (cannot be easily recovered)</li>
          </ul>
          <p><strong>How to do it:</strong></p>
          <ul>
            <li>Right-click on a file to see options for Copy, Cut, Delete</li>
            <li>Drag and drop files to move them between folders</li>
            <li>Select multiple files by holding Ctrl (Windows) or Cmd (Mac) while clicking</li>
          </ul>
          <p><strong>Important:</strong> Think before you delete! Check the Recycle Bin before emptying it.</p>
        `,
        exercises: [
          {
            id: 'files-3-q1',
            question: 'What is the difference between Copy and Move?',
            type: 'multiple-choice',
            options: [
              'There is no difference',
              'Copy keeps the original, Move removes it',
              'Move keeps the original, Copy removes it',
              'Both delete the original',
            ],
            correctAnswer: 1,
          },
          {
            id: 'files-3-q2',
            question: 'Files in the Recycle Bin are permanently deleted and cannot be recovered.',
            type: 'true-false',
            correctAnswer: 'false',
          },
          {
            id: 'files-3-q3',
            question: 'How can you select multiple files at once?',
            type: 'multiple-choice',
            options: [
              'Click each file one at a time',
              'Hold Ctrl/Cmd while clicking each file',
              'You cannot select multiple files',
              'Only by using keyboard shortcuts',
            ],
            correctAnswer: 1,
          },
        ],
      },
    ],
  },
  {
    id: 'email',
    title: 'Email Basics',
    description: 'Learn to send, receive, and manage emails',
    icon: 'Mail',
    lessons: [
      {
        id: 'email-1',
        title: 'Understanding Email',
        content: `
          <h3>What is Email?</h3>
          <p>Email (electronic mail) lets you send messages and files to anyone with an email address, anywhere in the world, instantly.</p>
          <ul>
            <li><strong>Email Address:</strong> Your unique identifier (e.g., yourname@gmail.com)</li>
            <li><strong>Parts of an email address:</strong>
              <ul>
                <li>Username: yourname</li>
                <li>@ symbol: separates username and domain</li>
                <li>Domain: gmail.com (the email provider)</li>
              </ul>
            </li>
          </ul>
          <p><strong>Popular Email Providers:</strong></p>
          <ul>
            <li>Gmail (Google)</li>
            <li>Outlook (Microsoft)</li>
            <li>Yahoo Mail</li>
          </ul>
          <p><strong>Why Use Email:</strong> Job applications, school communications, official documents, staying in touch with people</p>
        `,
        exercises: [
          {
            id: 'email-1-q1',
            question: 'In the email address john.smith@gmail.com, what is the domain?',
            type: 'multiple-choice',
            options: ['john.smith', '@', 'gmail.com', 'john'],
            correctAnswer: 2,
          },
          {
            id: 'email-1-q2',
            question: 'Email can only be sent within the same country.',
            type: 'true-false',
            correctAnswer: 'false',
          },
          {
            id: 'email-1-q3',
            question: 'What symbol separates the username from the domain in an email address?',
            type: 'multiple-choice',
            options: ['#', '@', '&', '*'],
            correctAnswer: 1,
          },
        ],
      },
      {
        id: 'email-2',
        title: 'Writing and Sending Emails',
        content: `
          <h3>Composing Professional Emails</h3>
          <p>A well-written email makes a good impression. Here's the structure:</p>
          <ul>
            <li><strong>To:</strong> Recipient's email address</li>
            <li><strong>Subject:</strong> Brief summary of what the email is about</li>
            <li><strong>Greeting:</strong> "Dear Sir/Madam" or "Hello [Name]"</li>
            <li><strong>Body:</strong> Your message - be clear and concise</li>
            <li><strong>Closing:</strong> "Thank you," "Best regards," etc.</li>
            <li><strong>Signature:</strong> Your name and contact information</li>
          </ul>
          <p><strong>Email Tips:</strong></p>
          <ul>
            <li>Use a clear subject line: "Job Application - Teacher Position" not "Hello"</li>
            <li>Check spelling and grammar before sending</li>
            <li>Be polite and professional</li>
            <li>Keep it concise - people appreciate brevity</li>
            <li>Double-check the recipient's address</li>
          </ul>
        `,
        exercises: [
          {
            id: 'email-2-q1',
            question: 'What should the subject line of an email contain?',
            type: 'multiple-choice',
            options: [
              'Your full address',
              'A brief summary of the email content',
              'The date and time',
              'Random text',
            ],
            correctAnswer: 1,
          },
          {
            id: 'email-2-q2',
            question: 'You should always check the spelling and grammar before sending an email.',
            type: 'true-false',
            correctAnswer: 'true',
          },
          {
            id: 'email-2-q3',
            question: 'Which is the most professional email closing?',
            type: 'multiple-choice',
            options: ['bye', 'Best regards,', 'later', 'thx'],
            correctAnswer: 1,
          },
        ],
      },
      {
        id: 'email-3',
        title: 'Managing Your Inbox',
        content: `
          <h3>Staying Organized</h3>
          <p>As you receive more emails, organization becomes important:</p>
          <ul>
            <li><strong>Inbox:</strong> Where new emails arrive</li>
            <li><strong>Sent:</strong> Emails you've sent to others</li>
            <li><strong>Drafts:</strong> Emails you started but haven't sent</li>
            <li><strong>Spam/Junk:</strong> Unwanted or suspicious emails</li>
            <li><strong>Trash:</strong> Deleted emails</li>
          </ul>
          <p><strong>Organization Tips:</strong></p>
          <ul>
            <li>Create folders/labels for different topics (Work, Personal, Bills)</li>
            <li>Delete unnecessary emails regularly</li>
            <li>Mark important emails with a star or flag</li>
            <li>Unsubscribe from unwanted newsletters</li>
            <li>Use search to find old emails quickly</li>
          </ul>
          <p><strong>Attachments:</strong> Files sent with emails. Common for documents, photos. Click to download and open.</p>
        `,
        exercises: [
          {
            id: 'email-3-q1',
            question: 'Where do new emails typically arrive?',
            type: 'multiple-choice',
            options: ['Sent folder', 'Inbox', 'Trash', 'Drafts'],
            correctAnswer: 1,
          },
          {
            id: 'email-3-q2',
            question: 'You should delete all emails in your spam folder without reading them.',
            type: 'true-false',
            correctAnswer: 'true',
          },
          {
            id: 'email-3-q3',
            question: 'What is an email attachment?',
            type: 'multiple-choice',
            options: [
              'The subject line',
              'A file sent with the email',
              'The email address',
              'A greeting',
            ],
            correctAnswer: 1,
          },
        ],
      },
    ],
  },
  {
    id: 'documents',
    title: 'Creating Documents',
    description: 'Learn to create and format text documents',
    icon: 'FileText',
    lessons: [
      {
        id: 'docs-1',
        title: 'Introduction to Word Processing',
        content: `
          <h3>Creating Text Documents</h3>
          <p>Word processors like Microsoft Word or Google Docs help you create professional documents.</p>
          <ul>
            <li><strong>What you can create:</strong> Letters, resumes, reports, school assignments</li>
            <li><strong>Basic Features:</strong>
              <ul>
                <li>Type and edit text easily</li>
                <li>Change fonts and sizes</li>
                <li>Add formatting (bold, italic, underline)</li>
                <li>Insert images and tables</li>
                <li>Check spelling and grammar</li>
              </ul>
            </li>
          </ul>
          <p><strong>Getting Started:</strong></p>
          <ul>
            <li>Open the word processor</li>
            <li>Start typing your content</li>
            <li>Save your work frequently (Ctrl+S or Cmd+S)</li>
            <li>Give your document a meaningful name</li>
          </ul>
        `,
        exercises: [
          {
            id: 'docs-1-q1',
            question: 'What is a word processor used for?',
            type: 'multiple-choice',
            options: [
              'Editing photos',
              'Creating and formatting text documents',
              'Browsing the internet',
              'Playing games',
            ],
            correctAnswer: 1,
          },
          {
            id: 'docs-1-q2',
            question: 'You should save your document frequently while working.',
            type: 'true-false',
            correctAnswer: 'true',
          },
          {
            id: 'docs-1-q3',
            question: 'Which keyboard shortcut saves your document?',
            type: 'multiple-choice',
            options: ['Ctrl+C', 'Ctrl+V', 'Ctrl+S', 'Ctrl+Z'],
            correctAnswer: 2,
          },
        ],
      },
      {
        id: 'docs-2',
        title: 'Formatting Text',
        content: `
          <h3>Making Your Document Look Professional</h3>
          <p>Formatting makes your document easier to read and more attractive:</p>
          <ul>
            <li><strong>Font:</strong> The style of text (Arial, Times New Roman, etc.)</li>
            <li><strong>Font Size:</strong> How large the text appears (12 is standard for body text)</li>
            <li><strong>Text Styles:</strong>
              <ul>
                <li><strong>Bold</strong> - for emphasis or headings</li>
                <li><em>Italic</em> - for titles or emphasis</li>
                <li><u>Underline</u> - for important points</li>
              </ul>
            </li>
            <li><strong>Alignment:</strong> Left, Center, Right, or Justified</li>
            <li><strong>Lists:</strong> Bullet points or numbered lists</li>
          </ul>
          <p><strong>Best Practices:</strong></p>
          <ul>
            <li>Don't use too many different fonts (stick to 1-2)</li>
            <li>Keep font size readable (11-12 for body text)</li>
            <li>Use headings to organize long documents</li>
          </ul>
        `,
        exercises: [
          {
            id: 'docs-2-q1',
            question: 'What is the standard font size for body text in most documents?',
            type: 'multiple-choice',
            options: ['8', '10', '12', '16'],
            correctAnswer: 2,
          },
          {
            id: 'docs-2-q2',
            question: 'Using many different fonts makes your document look more professional.',
            type: 'true-false',
            correctAnswer: 'false',
          },
          {
            id: 'docs-2-q3',
            question: 'Which text style is best for making headings stand out?',
            type: 'multiple-choice',
            options: ['Italic', 'Bold', 'Underline', 'Strikethrough'],
            correctAnswer: 1,
          },
        ],
      },
      {
        id: 'docs-3',
        title: 'Creating a Resume',
        content: `
          <h3>Your Professional Introduction</h3>
          <p>A resume is a document that summarizes your education, skills, and experience for potential employers.</p>
          <ul>
            <li><strong>Contact Information:</strong> Name, phone, email at the top</li>
            <li><strong>Objective:</strong> Brief statement about your career goals</li>
            <li><strong>Education:</strong> Schools attended, degrees, years</li>
            <li><strong>Work Experience:</strong> Jobs held, responsibilities, achievements</li>
            <li><strong>Skills:</strong> Computer skills, languages, relevant abilities</li>
          </ul>
          <p><strong>Resume Tips:</strong></p>
          <ul>
            <li>Keep it to 1-2 pages</li>
            <li>Use clear headings</li>
            <li>List most recent experience first</li>
            <li>Use action words (managed, created, developed)</li>
            <li>Proofread carefully - no spelling errors!</li>
            <li>Save as PDF before sending to preserve formatting</li>
          </ul>
        `,
        exercises: [
          {
            id: 'docs-3-q1',
            question: 'What information goes at the top of a resume?',
            type: 'multiple-choice',
            options: [
              'Work experience',
              'Contact information',
              'References',
              'Hobbies',
            ],
            correctAnswer: 1,
          },
          {
            id: 'docs-3-q2',
            question: 'A resume should always be more than 3 pages long.',
            type: 'true-false',
            correctAnswer: 'false',
          },
          {
            id: 'docs-3-q3',
            question: 'How should you list your work experience on a resume?',
            type: 'multiple-choice',
            options: [
              'Oldest jobs first',
              'Most recent jobs first',
              'In random order',
              'Only current job',
            ],
            correctAnswer: 1,
          },
        ],
      },
    ],
  },
  {
    id: 'presentations',
    title: 'PowerPoint & Presentations',
    description: 'Create engaging slideshows and presentations',
    icon: 'Presentation',
    lessons: [
      {
        id: 'ppt-1',
        title: 'Introduction to PowerPoint',
        content: `
          <h3>What is PowerPoint?</h3>
          <p>Microsoft PowerPoint (or Google Slides) is presentation software that helps you create slideshows for school projects, business meetings, and public speaking.</p>
          <p><strong>What You Can Create:</strong></p>
          <ul>
            <li>School project presentations</li>
            <li>Business proposals and reports</li>
            <li>Training materials</li>
            <li>Photo slideshows</li>
            <li>Lesson plans and educational content</li>
          </ul>
          <p><strong>Why Use PowerPoint:</strong></p>
          <ul>
            <li><strong>Visual Communication:</strong> Pictures and graphics make information easier to understand</li>
            <li><strong>Organized Content:</strong> Break information into digestible slides</li>
            <li><strong>Professional Appearance:</strong> Impress your audience with well-designed slides</li>
            <li><strong>Engaging:</strong> Keep audience attention better than plain text</li>
          </ul>
          <p><strong>Getting Started:</strong></p>
          <ul>
            <li>Open PowerPoint from Start Menu or search</li>
            <li>Choose a blank presentation or template</li>
            <li>Each slide is like a page in your presentation</li>
          </ul>
        `,
        exercises: [
          {
            id: 'ppt-1-q1',
            question: 'What is PowerPoint used for?',
            type: 'multiple-choice',
            options: [
              'Editing photos',
              'Creating presentations and slideshows',
              'Browsing the internet',
              'Sending emails',
            ],
            correctAnswer: 1,
          },
          {
            id: 'ppt-1-q2',
            question: 'Visual presentations help make information easier to understand.',
            type: 'true-false',
            correctAnswer: 'true',
          },
          {
            id: 'ppt-1-q3',
            question: 'Each page in a PowerPoint presentation is called a:',
            type: 'multiple-choice',
            options: ['Document', 'Slide', 'Sheet', 'Page'],
            correctAnswer: 1,
          },
        ],
      },
      {
        id: 'ppt-2',
        title: 'Creating Your First Presentation',
        content: `
          <h3>Building a PowerPoint Presentation Step-by-Step</h3>
          <p><strong>Step 1: Start a New Presentation</strong></p>
          <ul>
            <li>Open PowerPoint</li>
            <li>Click "Blank Presentation" or choose a template</li>
            <li>Templates provide pre-designed layouts and colors</li>
          </ul>
          <p><strong>Step 2: Add Slides</strong></p>
          <ul>
            <li>Click "New Slide" on the Home tab</li>
            <li>Or press Ctrl+M (keyboard shortcut)</li>
            <li>Choose a layout: Title Slide, Title & Content, Two Content, etc.</li>
          </ul>
          <p><strong>Step 3: Add Content to Slides</strong></p>
          <ul>
            <li><strong>Title Slide:</strong> Click on "Click to add title" and type your presentation title</li>
            <li><strong>Subtitle:</strong> Add your name, date, or topic description</li>
            <li><strong>Content Slides:</strong> Click text boxes to add bullet points, paragraphs</li>
          </ul>
          <p><strong>Step 4: Add Visual Elements</strong></p>
          <ul>
            <li><strong>Images:</strong> Insert tab → Pictures → Choose from computer</li>
            <li><strong>Shapes:</strong> Insert tab → Shapes → Select shape</li>
            <li><strong>Icons:</strong> Insert tab → Icons → Browse and select</li>
            <li><strong>SmartArt:</strong> Insert tab → SmartArt → Choose diagram type</li>
          </ul>
          <p><strong>Step 5: Save Your Presentation</strong></p>
          <ul>
            <li>Click File → Save As</li>
            <li>Choose location (Documents, Desktop, etc.)</li>
            <li>Give it a clear name: "Science_Project_2024"</li>
            <li>Save regularly while working (Ctrl+S)</li>
          </ul>
        `,
        exercises: [
          {
            id: 'ppt-2-q1',
            question: 'What keyboard shortcut adds a new slide in PowerPoint?',
            type: 'multiple-choice',
            options: ['Ctrl+S', 'Ctrl+M', 'Ctrl+N', 'Ctrl+P'],
            correctAnswer: 1,
          },
          {
            id: 'ppt-2-q2',
            question: 'You should save your presentation frequently while working on it.',
            type: 'true-false',
            correctAnswer: 'true',
          },
          {
            id: 'ppt-2-q3',
            question: 'Where do you go to add images to your presentation?',
            type: 'multiple-choice',
            options: ['Home tab', 'Insert tab', 'Design tab', 'View tab'],
            correctAnswer: 1,
          },
        ],
      },
      {
        id: 'ppt-3',
        title: 'Designing Professional Slides',
        content: `
          <h3>Making Your Presentation Look Great</h3>
          <p><strong>Design Principles:</strong></p>
          <ul>
            <li><strong>Keep it Simple:</strong> Don't overcrowd slides with too much text</li>
            <li><strong>6x6 Rule:</strong> Maximum 6 bullet points per slide, 6 words per bullet</li>
            <li><strong>Consistent Design:</strong> Use the same fonts and colors throughout</li>
            <li><strong>High Contrast:</strong> Dark text on light background (or vice versa)</li>
          </ul>
          <p><strong>Choosing Themes and Colors:</strong></p>
          <ul>
            <li>Go to <strong>Design tab</strong> → Choose a theme</li>
            <li>Themes automatically coordinate colors, fonts, and effects</li>
            <li>Click <strong>Variants</strong> to change color schemes</li>
            <li>Stick to 2-3 colors maximum for professional look</li>
          </ul>
          <p><strong>Text Formatting Tips:</strong></p>
          <ul>
            <li>Use <strong>large fonts</strong> - minimum 24pt for body text, 36pt+ for titles</li>
            <li>Choose <strong>readable fonts</strong> like Arial, Calibri, or Helvetica</li>
            <li>Avoid fancy script fonts that are hard to read</li>
            <li>Use <strong>bold</strong> for emphasis, not underline</li>
          </ul>
          <p><strong>Using Images Effectively:</strong></p>
          <ul>
            <li>Use high-quality images, not blurry or pixelated</li>
            <li>Images should relate to your content</li>
            <li>Don't let images overpower your message</li>
            <li>Resize images: Click and drag corners (hold Shift to keep proportions)</li>
          </ul>
          <p><strong>Adding Transitions (Optional):</strong></p>
          <ul>
            <li>Transitions tab → Choose effect (Fade, Push, Wipe, etc.)</li>
            <li>Keep it simple - fancy transitions can be distracting</li>
            <li>Use the same transition throughout for consistency</li>
          </ul>
        `,
        exercises: [
          {
            id: 'ppt-3-q1',
            question: 'What is the recommended minimum font size for body text in presentations?',
            type: 'multiple-choice',
            options: ['12pt', '18pt', '24pt', '36pt'],
            correctAnswer: 2,
          },
          {
            id: 'ppt-3-q2',
            question: 'It is best to use many different colors and fancy fonts to make your presentation exciting.',
            type: 'true-false',
            correctAnswer: 'false',
          },
          {
            id: 'ppt-3-q3',
            question: 'The 6x6 rule means:',
            type: 'multiple-choice',
            options: [
              '6 slides maximum',
              '6 colors maximum',
              'Maximum 6 bullet points per slide, 6 words per bullet',
              '6 images per slide',
            ],
            correctAnswer: 2,
          },
        ],
      },
      {
        id: 'ppt-4',
        title: 'Presenting Your Slideshow',
        content: `
          <h3>Delivering Your Presentation</h3>
          <p><strong>Starting the Slideshow:</strong></p>
          <ul>
            <li>Press <strong>F5</strong> to start from the beginning</li>
            <li>Press <strong>Shift+F5</strong> to start from current slide</li>
            <li>Or click "Slideshow" tab → "From Beginning"</li>
          </ul>
          <p><strong>Navigating During Presentation:</strong></p>
          <ul>
            <li><strong>Next slide:</strong> Click mouse, press Space, or arrow key →</li>
            <li><strong>Previous slide:</strong> Press Backspace or arrow key ←</li>
            <li><strong>Go to specific slide:</strong> Type slide number and press Enter</li>
            <li><strong>End slideshow:</strong> Press Esc key</li>
            <li><strong>Black screen:</strong> Press B (useful for pausing)</li>
            <li><strong>White screen:</strong> Press W</li>
          </ul>
          <p><strong>Presentation Tips:</strong></p>
          <ul>
            <li><strong>Practice beforehand:</strong> Rehearse your presentation multiple times</li>
            <li><strong>Don't read from slides:</strong> Slides are visual aids, not scripts</li>
            <li><strong>Make eye contact:</strong> Look at your audience, not the screen</li>
            <li><strong>Speak clearly and slowly:</strong> Give audience time to absorb information</li>
            <li><strong>Be prepared:</strong> Bring backup (USB drive, email to yourself)</li>
          </ul>
          <p><strong>Presenter View (Helpful Feature):</strong></p>
          <ul>
            <li>Shows your notes, next slide preview, and timer on your screen</li>
            <li>Audience only sees the main slides</li>
            <li>Turn on: Slideshow tab → Use Presenter View</li>
          </ul>
          <p><strong>Printing Handouts:</strong></p>
          <ul>
            <li>File → Print</li>
            <li>Under "Settings" choose "Handouts" instead of "Full Page Slides"</li>
            <li>Select slides per page (3, 6, or 9 work well)</li>
            <li>Gives audience something to take notes on</li>
          </ul>
        `,
        exercises: [
          {
            id: 'ppt-4-q1',
            question: 'Which key starts a PowerPoint slideshow from the beginning?',
            type: 'multiple-choice',
            options: ['F1', 'F5', 'F10', 'F12'],
            correctAnswer: 1,
          },
          {
            id: 'ppt-4-q2',
            question: 'You should read everything on your slides word-for-word to the audience.',
            type: 'true-false',
            correctAnswer: 'false',
          },
          {
            id: 'ppt-4-q3',
            question: 'What does pressing "B" during a presentation do?',
            type: 'multiple-choice',
            options: [
              'Goes back to previous slide',
              'Shows a black screen',
              'Ends the presentation',
              'Adds a bookmark',
            ],
            correctAnswer: 1,
          },
        ],
      },
    ],
  },
  {
    id: 'shortcuts',
    title: 'Advanced Keyboard Shortcuts',
    description: 'Master time-saving keyboard combinations and tricks',
    icon: 'Zap',
    lessons: [
      {
        id: 'shortcuts-1',
        title: 'Text Editing Shortcuts',
        content: `
          <h3>Work Faster with Text</h3>
          <p>These shortcuts work in almost all programs where you type text (Word, email, browsers, etc.):</p>
          <p><strong>Basic Text Operations:</strong></p>
          <ul>
            <li><strong>Ctrl+X:</strong> Cut selected text/files (removes and copies to clipboard)</li>
            <li><strong>Ctrl+C:</strong> Copy selected text/files (copies without removing)</li>
            <li><strong>Ctrl+V:</strong> Paste copied or cut items</li>
            <li><strong>Ctrl+Z:</strong> Undo last action</li>
            <li><strong>Ctrl+Y:</strong> Redo (opposite of undo)</li>
            <li><strong>Ctrl+A:</strong> Select all content in current document/window</li>
          </ul>
          <p><strong>Advanced Text Selection:</strong></p>
          <ul>
            <li><strong>Shift + Arrow Keys:</strong> Select text character by character or line by line</li>
            <li><strong>Ctrl + Shift + Arrow:</strong> Select text word by word</li>
            <li><strong>Ctrl + Shift + Home:</strong> Select from cursor to beginning of document</li>
            <li><strong>Ctrl + Shift + End:</strong> Select from cursor to end of document</li>
            <li><strong>Shift + Home:</strong> Select from cursor to beginning of line</li>
            <li><strong>Shift + End:</strong> Select from cursor to end of line</li>
          </ul>
          <p><strong>Text Navigation:</strong></p>
          <ul>
            <li><strong>Ctrl + Left/Right Arrow:</strong> Jump between words</li>
            <li><strong>Ctrl + Home:</strong> Go to beginning of document</li>
            <li><strong>Ctrl + End:</strong> Go to end of document</li>
            <li><strong>Home:</strong> Go to beginning of current line</li>
            <li><strong>End:</strong> Go to end of current line</li>
          </ul>
          <p><strong>Text Formatting (in Word, emails):</strong></p>
          <ul>
            <li><strong>Ctrl+B:</strong> Make text bold</li>
            <li><strong>Ctrl+I:</strong> Make text italic</li>
            <li><strong>Ctrl+U:</strong> Underline text</li>
          </ul>
        `,
        exercises: [
          {
            id: 'shortcuts-1-q1',
            question: 'What is the difference between Ctrl+C and Ctrl+X?',
            type: 'multiple-choice',
            options: [
              'There is no difference',
              'Ctrl+C copies, Ctrl+X cuts (removes)',
              'Ctrl+C cuts, Ctrl+X copies',
              'Both delete the selected item',
            ],
            correctAnswer: 1,
          },
          {
            id: 'shortcuts-1-q2',
            question: 'Ctrl+A selects all content in the current window or document.',
            type: 'true-false',
            correctAnswer: 'true',
          },
          {
            id: 'shortcuts-1-q3',
            question: 'Which shortcut makes text bold?',
            type: 'multiple-choice',
            options: ['Ctrl+B', 'Ctrl+I', 'Ctrl+U', 'Ctrl+T'],
            correctAnswer: 0,
          },
        ],
      },
      {
        id: 'shortcuts-2',
        title: 'File Management Shortcuts',
        content: `
          <h3>Manage Files Quickly</h3>
          <p><strong>File Explorer Operations:</strong></p>
          <ul>
            <li><strong>Windows + E:</strong> Open File Explorer</li>
            <li><strong>Ctrl + N:</strong> Open new window/folder</li>
            <li><strong>Ctrl + W:</strong> Close current window</li>
            <li><strong>Ctrl + Shift + N:</strong> Create new folder</li>
            <li><strong>F2:</strong> Rename selected file or folder</li>
            <li><strong>Delete:</strong> Move file to Recycle Bin</li>
            <li><strong>Shift + Delete:</strong> Permanently delete (skip Recycle Bin)</li>
            <li><strong>Ctrl + Shift + Delete:</strong> Open disk cleanup/delete browser history</li>
          </ul>
          <p><strong>File Selection:</strong></p>
          <ul>
            <li><strong>Ctrl + Click:</strong> Select multiple individual files</li>
            <li><strong>Shift + Click:</strong> Select range of files (first to last)</li>
            <li><strong>Ctrl + A:</strong> Select all files in current folder</li>
          </ul>
          <p><strong>View and Navigation:</strong></p>
          <ul>
            <li><strong>Alt + Up Arrow:</strong> Go up one folder level</li>
            <li><strong>Alt + Left Arrow:</strong> Go back to previous folder</li>
            <li><strong>Alt + Right Arrow:</strong> Go forward</li>
            <li><strong>Backspace:</strong> Go back one folder</li>
            <li><strong>F5:</strong> Refresh current window</li>
          </ul>
        `,
        exercises: [
          {
            id: 'shortcuts-2-q1',
            question: 'Which shortcut creates a new folder?',
            type: 'multiple-choice',
            options: [
              'Ctrl + N',
              'Ctrl + Shift + N',
              'Windows + N',
              'Alt + N',
            ],
            correctAnswer: 1,
          },
          {
            id: 'shortcuts-2-q2',
            question: 'Shift + Delete permanently deletes files without sending them to Recycle Bin.',
            type: 'true-false',
            correctAnswer: 'true',
          },
          {
            id: 'shortcuts-2-q3',
            question: 'What does F2 do when a file is selected?',
            type: 'multiple-choice',
            options: [
              'Deletes the file',
              'Renames the file',
              'Opens the file',
              'Copies the file',
            ],
            correctAnswer: 1,
          },
        ],
      },
      {
        id: 'shortcuts-3',
        title: 'System and Window Management',
        content: `
          <h3>Control Your Computer Efficiently</h3>
          <p><strong>Window Management:</strong></p>
          <ul>
            <li><strong>Alt + Tab:</strong> Switch between open programs/windows</li>
            <li><strong>Alt + F4:</strong> Close current program or window</li>
            <li><strong>Windows + D:</strong> Show desktop (minimize all windows)</li>
            <li><strong>Windows + M:</strong> Minimize all windows</li>
            <li><strong>Windows + L:</strong> Lock your computer</li>
            <li><strong>Windows + Tab:</strong> Open Task View (see all windows)</li>
            <li><strong>Windows + Left/Right Arrow:</strong> Snap window to left or right half of screen</li>
            <li><strong>Windows + Up Arrow:</strong> Maximize window</li>
            <li><strong>Windows + Down Arrow:</strong> Minimize/restore window</li>
          </ul>
          <p><strong>System Controls:</strong></p>
          <ul>
            <li><strong>Ctrl + Alt + Delete:</strong> Open security screen (Task Manager, Lock, Sign out)</li>
            <li><strong>Ctrl + Shift + Esc:</strong> Open Task Manager directly</li>
            <li><strong>Windows + I:</strong> Open Settings</li>
            <li><strong>Windows + X:</strong> Open Quick Link menu (power user menu)</li>
            <li><strong>Windows + R:</strong> Open Run dialog box</li>
            <li><strong>Windows + S:</strong> Open Search</li>
            <li><strong>Windows + PrtScn:</strong> Take screenshot and save to Pictures folder</li>
            <li><strong>Alt + PrtScn:</strong> Screenshot of active window only</li>
          </ul>
          <p><strong>Browser Shortcuts:</strong></p>
          <ul>
            <li><strong>Ctrl + T:</strong> Open new tab</li>
            <li><strong>Ctrl + W:</strong> Close current tab</li>
            <li><strong>Ctrl + Shift + T:</strong> Reopen last closed tab</li>
            <li><strong>Ctrl + Tab:</strong> Switch to next tab</li>
            <li><strong>Ctrl + L:</strong> Go to address bar</li>
            <li><strong>Ctrl + D:</strong> Bookmark current page</li>
            <li><strong>F5 or Ctrl + R:</strong> Refresh page</li>
            <li><strong>Ctrl + Plus (+):</strong> Zoom in</li>
            <li><strong>Ctrl + Minus (-):</strong> Zoom out</li>
            <li><strong>Ctrl + 0:</strong> Reset zoom to 100%</li>
          </ul>
        `,
        exercises: [
          {
            id: 'shortcuts-3-q1',
            question: 'What does Windows + L do?',
            type: 'multiple-choice',
            options: [
              'Opens File Explorer',
              'Locks your computer',
              'Closes all windows',
              'Opens Settings',
            ],
            correctAnswer: 1,
          },
          {
            id: 'shortcuts-3-q2',
            question: 'Ctrl + Shift + Esc opens Task Manager directly.',
            type: 'true-false',
            correctAnswer: 'true',
          },
          {
            id: 'shortcuts-3-q3',
            question: 'Which shortcut reopens your last closed browser tab?',
            type: 'multiple-choice',
            options: [
              'Ctrl + T',
              'Ctrl + W',
              'Ctrl + Shift + T',
              'Ctrl + Tab',
            ],
            correctAnswer: 2,
          },
        ],
      },
      {
        id: 'shortcuts-4',
        title: 'Special Windows Tricks',
        content: `
          <h3>Hidden Windows Features and Quick Actions</h3>
          <p><strong>Quick Shutdown Methods:</strong></p>
          <ul>
            <li><strong>Alt + F4 on Desktop:</strong> Shows shutdown dialog with options</li>
            <li><strong>Windows + X, then U, then U:</strong> Quick shutdown</li>
            <li><strong>Windows + X, then U, then R:</strong> Quick restart</li>
            <li><strong>Ctrl + Alt + Delete → Power button:</strong> Shutdown/Restart options</li>
          </ul>
          <p><strong>Run Dialog Commands (Windows + R):</strong></p>
          <ul>
            <li><strong>Type "cmd":</strong> Opens Command Prompt</li>
            <li><strong>Type "notepad":</strong> Opens Notepad</li>
            <li><strong>Type "calc":</strong> Opens Calculator</li>
            <li><strong>Type "mspaint":</strong> Opens Paint</li>
            <li><strong>Type "control":</strong> Opens Control Panel</li>
            <li><strong>Type ".":</strong> Opens current user folder</li>
            <li><strong>Type "shutdown /s /t 0":</strong> Immediate shutdown</li>
            <li><strong>Type "shutdown /r /t 0":</strong> Immediate restart</li>
          </ul>
          <p><strong>Accessibility Shortcuts:</strong></p>
          <ul>
            <li><strong>Windows + Plus (+):</strong> Open Magnifier (zoom in on screen)</li>
            <li><strong>Windows + Esc:</strong> Close Magnifier</li>
            <li><strong>Windows + U:</strong> Open Accessibility/Ease of Access settings</li>
            <li><strong>Windows + Ctrl + Enter:</strong> Turn on Narrator (screen reader)</li>
          </ul>
          <p><strong>Virtual Desktop Shortcuts:</strong></p>
          <ul>
            <li><strong>Windows + Ctrl + D:</strong> Create new virtual desktop</li>
            <li><strong>Windows + Ctrl + Left/Right:</strong> Switch between virtual desktops</li>
            <li><strong>Windows + Ctrl + F4:</strong> Close current virtual desktop</li>
          </ul>
          <p><strong>Function Key Actions:</strong></p>
          <ul>
            <li><strong>F1:</strong> Open Help in most programs</li>
            <li><strong>F2:</strong> Rename selected file/folder</li>
            <li><strong>F3:</strong> Open search in File Explorer</li>
            <li><strong>F4:</strong> Show address bar history in File Explorer</li>
            <li><strong>F5:</strong> Refresh/Reload</li>
            <li><strong>F6:</strong> Cycle through screen elements</li>
            <li><strong>F11:</strong> Toggle full screen mode in browsers</li>
            <li><strong>F12:</strong> Open Developer Tools in browsers</li>
          </ul>
        `,
        exercises: [
          {
            id: 'shortcuts-4-q1',
            question: 'What happens when you press Alt + F4 on the desktop?',
            type: 'multiple-choice',
            options: [
              'Opens File Explorer',
              'Shows shutdown dialog',
              'Locks the computer',
              'Opens Settings',
            ],
            correctAnswer: 1,
          },
          {
            id: 'shortcuts-4-q2',
            question: 'Windows + R opens the Run dialog box where you can type commands.',
            type: 'true-false',
            correctAnswer: 'true',
          },
          {
            id: 'shortcuts-4-q3',
            question: 'What command opens Calculator in the Run dialog?',
            type: 'multiple-choice',
            options: ['calculator', 'calc', 'math', 'compute'],
            correctAnswer: 1,
          },
        ],
      },
    ],
  },
  {
    id: 'windows-tips',
    title: 'Windows Tips & Tricks',
    description: 'Master Windows features and hidden utilities',
    icon: 'Lightbulb',
    lessons: [
      {
        id: 'tips-1',
        title: 'Task Manager Essentials',
        content: `
          <h3>Understanding Task Manager</h3>
          <p>Task Manager is a powerful tool that shows what's running on your computer and helps fix problems.</p>
          <p><strong>Opening Task Manager:</strong></p>
          <ul>
            <li>Press <strong>Ctrl + Shift + Esc</strong></li>
            <li>Or press <strong>Ctrl + Alt + Delete</strong> → Select Task Manager</li>
            <li>Or right-click Taskbar → Task Manager</li>
          </ul>
          <p><strong>Task Manager Tabs:</strong></p>
          <ul>
            <li><strong>Processes:</strong> Shows all running programs and apps
              <ul>
                <li>See which programs are using CPU, memory, disk</li>
                <li>Right-click to End Task if program is frozen</li>
              </ul>
            </li>
            <li><strong>Performance:</strong> Shows real-time CPU, memory, disk, and network usage
              <ul>
                <li>Monitor computer performance</li>
                <li>Check if computer is running slow</li>
              </ul>
            </li>
            <li><strong>Startup:</strong> Control which programs start when you turn on computer
              <ul>
                <li>Disable unnecessary startup programs to boot faster</li>
                <li>Right-click programs → Enable/Disable</li>
              </ul>
            </li>
          </ul>
          <p><strong>When to Use Task Manager:</strong></p>
          <ul>
            <li>A program is frozen or not responding</li>
            <li>Computer is running very slowly</li>
            <li>You want to see what's using your resources</li>
            <li>You want to stop unnecessary programs</li>
          </ul>
          <p><strong>How to Close Frozen Programs:</strong></p>
          <ul>
            <li>1. Open Task Manager (Ctrl + Shift + Esc)</li>
            <li>2. Find the frozen program in the list</li>
            <li>3. Click on it to select</li>
            <li>4. Click "End Task" button at bottom</li>
            <li>5. Wait a few seconds for program to close</li>
          </ul>
        `,
        exercises: [
          {
            id: 'tips-1-q1',
            question: 'Which keyboard shortcut opens Task Manager directly?',
            type: 'multiple-choice',
            options: [
              'Ctrl + Alt + Delete',
              'Ctrl + Shift + Esc',
              'Windows + T',
              'Alt + Tab',
            ],
            correctAnswer: 1,
          },
          {
            id: 'tips-1-q2',
            question: 'You can disable startup programs in Task Manager to make your computer boot faster.',
            type: 'true-false',
            correctAnswer: 'true',
          },
          {
            id: 'tips-1-q3',
            question: 'What should you do if a program is frozen?',
            type: 'multiple-choice',
            options: [
              'Restart the computer immediately',
              'Wait for hours',
              'Use Task Manager to End Task',
              'Delete the program',
            ],
            correctAnswer: 2,
          },
        ],
      },
      {
        id: 'tips-2',
        title: 'Customizing Windows',
        content: `
          <h3>Personalize Your Computer</h3>
          <p><strong>Desktop Customization:</strong></p>
          <ul>
            <li><strong>Change Wallpaper:</strong>
              <ul>
                <li>Right-click on desktop → Personalize</li>
                <li>Choose Background → Browse for image</li>
                <li>Or select from provided wallpapers</li>
              </ul>
            </li>
            <li><strong>Dark/Light Mode:</strong>
              <ul>
                <li>Settings → Personalization → Colors</li>
                <li>Choose Light, Dark, or Custom mode</li>
                <li>Dark mode reduces eye strain at night</li>
              </ul>
            </li>
            <li><strong>Taskbar Settings:</strong>
              <ul>
                <li>Right-click Taskbar → Taskbar settings</li>
                <li>Change position (bottom, top, left, right)</li>
                <li>Show/hide taskbar automatically</li>
                <li>Choose which icons appear</li>
              </ul>
            </li>
          </ul>
          <p><strong>Desktop Icons:</strong></p>
          <ul>
            <li><strong>Show/Hide System Icons:</strong>
              <ul>
                <li>Right-click desktop → View → Show desktop icons</li>
                <li>Settings → Personalization → Themes → Desktop icon settings</li>
                <li>Add This PC, Recycle Bin, Network, User's Files</li>
              </ul>
            </li>
            <li><strong>Arrange Icons:</strong>
              <ul>
                <li>Right-click desktop → Sort by (Name, Size, Date, Type)</li>
                <li>Auto arrange keeps icons organized</li>
                <li>Align to grid makes icons line up neatly</li>
              </ul>
            </li>
          </ul>
          <p><strong>Quick Access and Pinning:</strong></p>
          <ul>
            <li><strong>Pin to Taskbar:</strong> Right-click program → Pin to taskbar</li>
            <li><strong>Pin to Start Menu:</strong> Right-click program → Pin to Start</li>
            <li><strong>Create Desktop Shortcut:</strong> Right-click program → Send to → Desktop</li>
            <li><strong>Pin Folders:</strong> Drag frequently used folders to Quick Access in File Explorer</li>
          </ul>
          <p><strong>Display Settings:</strong></p>
          <ul>
            <li><strong>Screen Resolution:</strong> Settings → Display → Display resolution</li>
            <li><strong>Brightness:</strong> Settings → Display → Brightness slider</li>
            <li><strong>Night Light:</strong> Settings → Display → Night light (reduces blue light at night)</li>
            <li><strong>Text Size:</strong> Settings → Display → Scale and layout</li>
          </ul>
        `,
        exercises: [
          {
            id: 'tips-2-q1',
            question: 'How do you change the desktop wallpaper?',
            type: 'multiple-choice',
            options: [
              'Open Task Manager',
              'Right-click desktop → Personalize',
              'Press Windows + W',
              'Open Control Panel only',
            ],
            correctAnswer: 1,
          },
          {
            id: 'tips-2-q2',
            question: 'Dark mode can help reduce eye strain when using the computer at night.',
            type: 'true-false',
            correctAnswer: 'true',
          },
          {
            id: 'tips-2-q3',
            question: 'What does "Pin to Taskbar" do?',
            type: 'multiple-choice',
            options: [
              'Deletes the program',
              'Adds a quick access icon to the taskbar',
              'Hides the program',
              'Uninstalls the program',
            ],
            correctAnswer: 1,
          },
        ],
      },
      {
        id: 'tips-3',
        title: 'Windows Search and Shortcuts',
        content: `
          <h3>Find Anything Quickly</h3>
          <p><strong>Using Windows Search:</strong></p>
          <ul>
            <li><strong>Open Search:</strong>
              <ul>
                <li>Press <strong>Windows Key</strong> and start typing</li>
                <li>Or click Search icon on taskbar</li>
                <li>Or press <strong>Windows + S</strong></li>
              </ul>
            </li>
            <li><strong>What You Can Search:</strong>
              <ul>
                <li>Programs and apps (type "calculator", "word", "paint")</li>
                <li>Files and folders (type document names)</li>
                <li>Settings (type "wifi", "sound", "display")</li>
                <li>Web results (if nothing found locally)</li>
              </ul>
            </li>
            <li><strong>Search Tips:</strong>
              <ul>
                <li>Type partial names - Windows will suggest matches</li>
                <li>Use filters: "kind:document", "modified:today"</li>
                <li>Search in specific folders using File Explorer search box</li>
              </ul>
            </li>
          </ul>
          <p><strong>Snipping Tool / Snip & Sketch:</strong></p>
          <ul>
            <li><strong>Windows + Shift + S:</strong> Quick screenshot tool
              <ul>
                <li>Select rectangular area</li>
                <li>Freeform shape</li>
                <li>Window screenshot</li>
                <li>Full screen screenshot</li>
                <li>Screenshot copies to clipboard and notification appears</li>
              </ul>
            </li>
            <li><strong>Other Screenshot Methods:</strong>
              <ul>
                <li><strong>PrtScn:</strong> Screenshot entire screen (copies to clipboard)</li>
                <li><strong>Windows + PrtScn:</strong> Save screenshot to Pictures folder</li>
                <li><strong>Alt + PrtScn:</strong> Screenshot active window only</li>
              </ul>
            </li>
          </ul>
          <p><strong>File Explorer Tips:</strong></p>
          <ul>
            <li><strong>Quick Access:</strong> Pin frequently used folders for easy access</li>
            <li><strong>Address Bar:</strong> Click to type folder path directly</li>
            <li><strong>Search Box:</strong> Search within current folder</li>
            <li><strong>Preview Pane:</strong> View tab → Preview pane (see file contents)</li>
            <li><strong>Details Pane:</strong> View tab → Details pane (see file information)</li>
            <li><strong>Ribbon:</strong> File, Home, Share, View tabs have many useful features</li>
          </ul>
          <p><strong>Emoji and Symbols:</strong></p>
          <ul>
            <li><strong>Windows + . (period):</strong> Opens emoji picker
              <ul>
                <li>Search for emojis 😊</li>
                <li>Insert symbols and special characters</li>
                <li>Works in any text field</li>
              </ul>
            </li>
          </ul>
        `,
        exercises: [
          {
            id: 'tips-3-q1',
            question: 'Which shortcut opens the emoji picker in Windows?',
            type: 'multiple-choice',
            options: [
              'Windows + E',
              'Windows + . (period)',
              'Ctrl + E',
              'Alt + E',
            ],
            correctAnswer: 1,
          },
          {
            id: 'tips-3-q2',
            question: 'Windows + Shift + S opens the quick screenshot tool.',
            type: 'true-false',
            correctAnswer: 'true',
          },
          {
            id: 'tips-3-q3',
            question: 'You can search for programs, files, and settings using Windows Search.',
            type: 'multiple-choice',
            options: [
              'Only programs',
              'Only files',
              'Programs, files, and settings',
              'Nothing',
            ],
            correctAnswer: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'troubleshooting',
    title: 'Troubleshooting & Maintenance',
    description: 'Fix common problems and keep your computer healthy',
    icon: 'Wrench',
    lessons: [
      {
        id: 'trouble-1',
        title: 'Common Computer Problems',
        content: `
          <h3>Solving Everyday Issues</h3>
          <p><strong>Computer Running Slow:</strong></p>
          <ul>
            <li><strong>Close Unnecessary Programs:</strong>
              <ul>
                <li>Open Task Manager (Ctrl + Shift + Esc)</li>
                <li>Check which programs are using most resources</li>
                <li>End tasks you don't need</li>
              </ul>
            </li>
            <li><strong>Restart Your Computer:</strong>
              <ul>
                <li>Clears memory and temporary files</li>
                <li>Fixes many minor issues</li>
                <li>Restart at least once a week</li>
              </ul>
            </li>
            <li><strong>Disable Startup Programs:</strong>
              <ul>
                <li>Task Manager → Startup tab</li>
                <li>Disable programs you don't need at startup</li>
                <li>Computer will boot faster</li>
              </ul>
            </li>
            <li><strong>Free Up Disk Space:</strong>
              <ul>
                <li>Delete unnecessary files</li>
                <li>Empty Recycle Bin</li>
                <li>Use Disk Cleanup (search "disk cleanup")</li>
              </ul>
            </li>
          </ul>
          <p><strong>Internet Not Working:</strong></p>
          <ul>
            <li><strong>Step 1:</strong> Check if WiFi is turned on (look for WiFi icon in taskbar)</li>
            <li><strong>Step 2:</strong> Click WiFi icon → Select your network → Connect</li>
            <li><strong>Step 3:</strong> Restart router (unplug for 30 seconds, plug back in)</li>
            <li><strong>Step 4:</strong> Restart computer</li>
            <li><strong>Step 5:</strong> Run Network Troubleshooter
              <ul>
                <li>Settings → Network & Internet → Status → Network troubleshooter</li>
              </ul>
            </li>
          </ul>
          <p><strong>Program Won't Open:</strong></p>
          <ul>
            <li>Wait a moment - it might be loading</li>
            <li>Check if it's already open (look in Task Manager)</li>
            <li>Restart the computer</li>
            <li>Right-click program → Run as administrator</li>
            <li>Reinstall the program if problem persists</li>
          </ul>
          <p><strong>Frozen Screen/Not Responding:</strong></p>
          <ul>
            <li>Wait 30 seconds - program might recover</li>
            <li>Press Ctrl + Shift + Esc to open Task Manager</li>
            <li>Select frozen program → End Task</li>
            <li>If screen completely frozen: Hold power button for 5-10 seconds to force shutdown</li>
            <li>Last resort only - may lose unsaved work</li>
          </ul>
        `,
        exercises: [
          {
            id: 'trouble-1-q1',
            question: 'What is the first thing you should try when a program is frozen?',
            type: 'multiple-choice',
            options: [
              'Immediately force shutdown',
              'Delete the program',
              'Wait and then use Task Manager to End Task',
              'Buy a new computer',
            ],
            correctAnswer: 2,
          },
          {
            id: 'trouble-1-q2',
            question: 'Restarting your computer regularly can help fix minor issues and improve performance.',
            type: 'true-false',
            correctAnswer: 'true',
          },
          {
            id: 'trouble-1-q3',
            question: 'Where do you disable startup programs?',
            type: 'multiple-choice',
            options: [
              'Control Panel',
              'Task Manager → Startup tab',
              'Settings → Programs',
              'Desktop',
            ],
            correctAnswer: 1,
          },
        ],
      },
      {
        id: 'trouble-2',
        title: 'System Maintenance',
        content: `
          <h3>Keep Your Computer Running Smoothly</h3>
          <p><strong>Windows Updates:</strong></p>
          <ul>
            <li><strong>Why Updates Matter:</strong>
              <ul>
                <li>Fix security vulnerabilities</li>
                <li>Improve performance and stability</li>
                <li>Add new features</li>
                <li>Fix bugs and errors</li>
              </ul>
            </li>
            <li><strong>Check for Updates:</strong>
              <ul>
                <li>Settings → Windows Update</li>
                <li>Click "Check for updates"</li>
                <li>Install available updates</li>
                <li>Restart when prompted</li>
              </ul>
            </li>
            <li><strong>Schedule Updates:</strong>
              <ul>
                <li>Windows Update → Advanced options</li>
                <li>Set active hours (when you use computer)</li>
                <li>Updates won't restart during active hours</li>
              </ul>
            </li>
          </ul>
          <p><strong>Disk Cleanup:</strong></p>
          <ul>
            <li><strong>Free Up Space:</strong>
              <ul>
                <li>Search "Disk Cleanup" in Start menu</li>
                <li>Select drive (usually C:)</li>
                <li>Check items to delete:
                  <ul>
                    <li>Temporary files</li>
                    <li>Recycle Bin</li>
                    <li>Downloaded program files</li>
                    <li>Thumbnails</li>
                  </ul>
                </li>
                <li>Click OK → Delete Files</li>
              </ul>
            </li>
            <li><strong>Storage Sense (Automatic Cleanup):</strong>
              <ul>
                <li>Settings → System → Storage</li>
                <li>Turn on Storage Sense</li>
                <li>Automatically deletes temporary files</li>
                <li>Empties Recycle Bin after 30 days</li>
              </ul>
            </li>
          </ul>
          <p><strong>Antivirus and Security:</strong></p>
          <ul>
            <li><strong>Windows Security (Built-in):</strong>
              <ul>
                <li>Settings → Privacy & Security → Windows Security</li>
                <li>Virus & threat protection → Quick scan</li>
                <li>Run scan at least weekly</li>
                <li>Keep real-time protection ON</li>
              </ul>
            </li>
            <li><strong>Safe Browsing Habits:</strong>
              <ul>
                <li>Don't click suspicious links</li>
                <li>Don't download from unknown sources</li>
                <li>Check for HTTPS on websites</li>
                <li>Be cautious with email attachments</li>
              </ul>
            </li>
          </ul>
          <p><strong>Regular Maintenance Checklist:</strong></p>
          <ul>
            <li>□ Restart computer at least once a week</li>
            <li>□ Check for Windows updates monthly</li>
            <li>□ Run Disk Cleanup monthly</li>
            <li>□ Run antivirus scan weekly</li>
            <li>□ Empty Recycle Bin regularly</li>
            <li>□ Uninstall programs you don't use</li>
            <li>□ Back up important files (to external drive or cloud)</li>
          </ul>
        `,
        exercises: [
          {
            id: 'trouble-2-q1',
            question: 'Why are Windows updates important?',
            type: 'multiple-choice',
            options: [
              'They make computer slower',
              'They fix security issues and improve performance',
              'They delete your files',
              'They are not important',
            ],
            correctAnswer: 1,
          },
          {
            id: 'trouble-2-q2',
            question: 'You should run a virus scan at least once a week.',
            type: 'true-false',
            correctAnswer: 'true',
          },
          {
            id: 'trouble-2-q3',
            question: 'What does Disk Cleanup do?',
            type: 'multiple-choice',
            options: [
              'Deletes all your files',
              'Removes temporary files and frees up space',
              'Formats the hard drive',
              'Installs new programs',
            ],
            correctAnswer: 1,
          },
        ],
      },
      {
        id: 'trouble-3',
        title: 'Data Backup and Recovery',
        content: `
          <h3>Protect Your Important Files</h3>
          <p><strong>Why Backup is Important:</strong></p>
          <ul>
            <li>Hardware can fail unexpectedly</li>
            <li>Accidental deletion happens</li>
            <li>Viruses can damage files</li>
            <li>Computer can be lost or stolen</li>
            <li><strong>Rule: If it's not backed up, it's not safe!</strong></li>
          </ul>
          <p><strong>Backup Methods:</strong></p>
          <ul>
            <li><strong>External Hard Drive/USB:</strong>
              <ul>
                <li>Copy important files to external drive</li>
                <li>Keep drive in safe place</li>
                <li>Update backup weekly or monthly</li>
                <li>Pros: Full control, one-time cost</li>
                <li>Cons: Can be lost or damaged</li>
              </ul>
            </li>
            <li><strong>Cloud Storage:</strong>
              <ul>
                <li>OneDrive (Microsoft) - comes with Windows</li>
                <li>Google Drive - 15GB free</li>
                <li>Dropbox, iCloud, etc.</li>
                <li>Pros: Access from anywhere, automatic sync</li>
                <li>Cons: Requires internet, limited free space</li>
              </ul>
            </li>
            <li><strong>Windows File History:</strong>
              <ul>
                <li>Automatic backup to external drive</li>
                <li>Settings → System → Storage → Advanced storage settings</li>
                <li>Backup options → Add a drive</li>
                <li>Automatically saves versions of files</li>
              </ul>
            </li>
          </ul>
          <p><strong>What to Backup:</strong></p>
          <ul>
            <li>Documents (school work, job applications)</li>
            <li>Photos and videos (irreplaceable memories)</li>
            <li>Important emails (save as files if needed)</li>
            <li>Contact information</li>
            <li>Bookmarks and passwords (export from browser)</li>
          </ul>
          <p><strong>Recovering Deleted Files:</strong></p>
          <ul>
            <li><strong>From Recycle Bin:</strong>
              <ul>
                <li>Open Recycle Bin on desktop</li>
                <li>Find deleted file</li>
                <li>Right-click → Restore</li>
                <li>File returns to original location</li>
              </ul>
            </li>
            <li><strong>Previous Versions:</strong>
              <ul>
                <li>Right-click file or folder</li>
                <li>Properties → Previous Versions tab</li>
                <li>Select earlier version → Restore</li>
                <li>Only works if File History was enabled</li>
              </ul>
            </li>
            <li><strong>Prevention:</strong>
              <ul>
                <li>Always check before deleting</li>
                <li>Don't empty Recycle Bin immediately</li>
                <li>Keep backups of important files</li>
              </ul>
            </li>
          </ul>
          <p><strong>3-2-1 Backup Rule (Best Practice):</strong></p>
          <ul>
            <li><strong>3</strong> copies of data (original + 2 backups)</li>
            <li><strong>2</strong> different types of storage (e.g., external drive + cloud)</li>
            <li><strong>1</strong> copy stored offsite (cloud or different location)</li>
          </ul>
        `,
        exercises: [
          {
            id: 'trouble-3-q1',
            question: 'Where can you restore recently deleted files from?',
            type: 'multiple-choice',
            options: [
              'Control Panel',
              'Recycle Bin',
              'Task Manager',
              'Settings',
            ],
            correctAnswer: 1,
          },
          {
            id: 'trouble-3-q2',
            question: 'Cloud storage requires an internet connection to access your files.',
            type: 'true-false',
            correctAnswer: 'true',
          },
          {
            id: 'trouble-3-q3',
            question: 'According to the 3-2-1 backup rule, how many copies of important data should you have?',
            type: 'multiple-choice',
            options: ['1 copy', '2 copies', '3 copies', '5 copies'],
            correctAnswer: 2,
          },
        ],
      },
    ],
  },
  cloudModule,
  paintModule,
];

// Attach curated video and website resources from moduleResources to each lesson
export const modules: Module[] = rawModules.map((mod) => ({
  ...mod,
  lessons: mod.lessons.map((lesson) => {
    const extraResources = moduleResources[lesson.id as keyof typeof moduleResources];
    if (!lesson.resources && extraResources) {
      return {
        ...lesson,
        resources: extraResources,
      };
    }
    return lesson;
  }),
}));
