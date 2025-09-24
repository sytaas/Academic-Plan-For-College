📘 Academic Dashboard For NSU
A comprehensive and interactive Academic Dashboard designed for students of Netaji Subhas University (NSU) to organize courses, syllabus, timetable, and daily to-do tasks in one place.

🚀 Features
🏠 Main Dashboard (index.html)
Dark-themed, responsive design for easy reading
Course Management: View and edit course names and YouTube links dynamically
Embedded Resources:

Syllabus PDF viewer
Timetable PDF viewer
To-Do List embedded as an iframe
Sticky navigation for quick section access

✅ To-Do List Manager (todo.html)
Date-based task tracking
Checklist for daily subjects/tasks
Notes section for each subject
Add, edit, or remove subjects dynamically
Drag-and-drop reordering
Auto-save using localStorage

📚 Syllabus & Timetable
PDF viewers for:
B.Tech Metallurgical Engineering Syllabus (Semesters 1–8)
Weekly class timetable (Section-wise)

🛠️ Tech Stack
Frontend: HTML5, CSS3, JavaScript (ES6)
Styling: Custom CSS with dark theme
Storage: Browser localStorage
PDF Viewer: Native <embed> tag

📁 Project Structure
Academic-Dashboard-NSU/
│
├── index.html              # Main dashboard
├── todo.html               # To-do list page
├── syllabus.pdf            # Syllabus PDF
├── timetable.pdf           # Timetable PDF
├── script.js               # To-do list functionality
├── style.css               # Global styles
├── todo-style.css          # To-do list specific styles
└── README.md

🧩 Sections Overview
1. Courses Section
Lists all Semester 1 courses
Each course has:
Course name (editable)
Watch button (links to YouTube playlist)
Edit button (to update name and link)

2. Syllabus Section
Embedded PDF viewer for the full syllabus
Option to open in new tab

4. Timetable Section
Embedded PDF viewer for weekly class schedule
Option to open in new tab

4. To-Do List Section
Embedded iframe linking to todo.html
Fully functional task manager with persistence

🧪 To-Do List Features
✅ Add new subjects
✏️ Edit subject names
🗑️ Remove subjects
📝 Add notes for each subject
📅 Save and load tasks by date
🔄 Drag to reorder subjects

🎓 Syllabus Content
The syllabus.pdf includes:
Course structure for B.Tech in Metallurgical Engineering
Semester-wise breakdown (1–8)
Credit distribution
List of subjects (Theory, Practical, Labs)
Program Outcomes (POs) and Course Outcomes (COs)

🕒 Timetable Content
The timetable.pdf includes:
Weekly schedule for B.Tech 1st Year
Section-wise timing (A to F)
Faculty names and room numbers
Lab schedules

🧭 How to Use
1. Open index.html in a browser.

2. Use the navigation bar to jump to:
Courses → Edit course info
Syllabus → View full syllabus
Timetable → Check weekly schedule
To-Do List → Manage daily tasks

3. In the To-Do List:
Select a date to load/save tasks
Check off completed tasks
Add notes for each subject
Use Edit Remove to manage subjects

🔧 Customization
You can easily:
Edit course links and names in index.html
Modify subjects in the To-Do List via the UI
Update PDF files (syllabus.pdf, timetable.pdf)
Adjust colors and styles in style.css and todo-style.css

👨‍💻 Developer
Abhishek Sharma
Designed for personal academic use at NSU.

📄 License
This project is intended for educational and personal use.

🌐 Live Preview
You can view the project by opening index.html in a web browser.
No server or backend required — it’s fully client-side.
