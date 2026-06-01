# 🎓 Student Management System (MongoDB + Python)

A simple command-line Student Management System built with Python and MongoDB. This project allows users to add, view, update, and delete student records while automatically calculating grades based on marks.

## 🚀 Features

- ➕ Add new student records
- 📋 View all students in a formatted table
- ✏️ Update student marks
- 🗑️ Delete student records
- 🎯 Automatic grade calculation
- 🔒 Unique Student ID validation
- 📦 MongoDB database integration

## 🛠️ Technologies Used

- Python 3
- MongoDB
- PyMongo

## 📂 Project Structure

```
student_manager.py
README.md
```

## 📦 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/student-management-system.git
cd student-management-system
```

### 2. Install Dependencies

```bash
pip install pymongo
```

### 3. Start MongoDB

Linux:

```bash
sudo systemctl start mongod
```

Windows:

```bash
net start MongoDB
```

### 4. Run the Project

```bash
python student_manager.py
```

## 🗄️ Database

Database Name:

```text
school_db
```

Collection Name:

```text
students
```

## 📊 Student Data Format

```json
{
  "student_id": "S101",
  "name": "John Doe",
  "course": "Computer Science",
  "marks": 85,
  "grade": "A",
  "added_on": "2026-05-22 10:30"
}
```

## 🎯 Grade System

| Marks | Grade |
|--------|--------|
| 90 - 100 | A+ |
| 80 - 89 | A |
| 70 - 79 | B |
| 60 - 69 | C |
| 50 - 59 | D |
| Below 50 | F |

## 📸 Menu Preview

```text
╔══════════════════════════════════════╗
║   🎓 Student Management System      ║
╠══════════════════════════════════════╣
║  1. Add Student                     ║
║  2. View All Students               ║
║  3. Update Marks                    ║
║  4. Delete Record                   ║
║  5. Exit                            ║
╚══════════════════════════════════════╝
```

## 🔮 Future Improvements

- Student search functionality
- Course-wise filtering
- Export records to CSV/Excel
- Graphical User Interface (GUI)
- Authentication system

## 👨‍💻 Author

Prince Raval

---

⭐ If you found this project useful, consider giving it a star!