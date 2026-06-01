"""
MongoDB + Python Student Management System
Requirements: pip install pymongo
MongoDB must be running locally or provide a connection string
"""

from pymongo import MongoClient
from pymongo.errors import ConnectionFailure, DuplicateKeyError
from datetime import datetime


# ─────────────────────────────────────────
#  Database Connection
# ─────────────────────────────────────────

def get_db():
    """Connect to MongoDB and return the database."""
    try:
        client = MongoClient("mongodb://localhost:27017/", serverSelectionTimeoutMS=3000)
        client.admin.command("ping")  # Test connection
        db = client["school_db"]
        db["students"].create_index("student_id", unique=True)
        return db
    except ConnectionFailure:
        print("\n❌  Could not connect to MongoDB.")
        print("    Make sure MongoDB is running: sudo systemctl start mongod")
        exit(1)


# ─────────────────────────────────────────
#  CRUD Operations
# ─────────────────────────────────────────

def add_student(db):
    """Add a new student to the database."""
    print("\n── Add Student ─────────────────────────")
    try:
        student_id = input("  Student ID   : ").strip()
        name       = input("  Full Name    : ").strip()
        course     = input("  Course       : ").strip()
        marks_in   = input("  Marks (0-100): ").strip()

        if not all([student_id, name, course, marks_in]):
            print("  ⚠  All fields are required.")
            return

        marks = float(marks_in)
        if not (0 <= marks <= 100):
            print("  ⚠  Marks must be between 0 and 100.")
            return

        student = {
            "student_id" : student_id,
            "name"       : name,
            "course"     : course,
            "marks"      : marks,
            "grade"      : compute_grade(marks),
            "added_on"   : datetime.now().strftime("%Y-%m-%d %H:%M"),
        }

        db["students"].insert_one(student)
        print(f"\n  ✅  Student '{name}' added successfully!")

    except ValueError:
        print("  ⚠  Invalid marks value. Please enter a number.")
    except DuplicateKeyError:
        print("  ⚠  A student with that ID already exists.")


def view_students(db):
    """Display all students in a formatted table."""
    print("\n── All Students ────────────────────────")
    students = list(db["students"].find({}, {"_id": 0}))

    if not students:
        print("  No records found.\n")
        return

    print(f"\n  {'ID':<12} {'Name':<22} {'Course':<18} {'Marks':>6}  {'Grade':<6}  {'Added On'}")
    print("  " + "─" * 80)
    for s in students:
        print(f"  {s['student_id']:<12} {s['name']:<22} {s['course']:<18} "
              f"{s['marks']:>6.1f}  {s['grade']:<6}  {s.get('added_on', 'N/A')}")
    print(f"\n  Total records: {len(students)}\n")


def update_marks(db):
    """Update a student's marks by student ID."""
    print("\n── Update Marks ────────────────────────")
    student_id = input("  Student ID      : ").strip()
    student    = db["students"].find_one({"student_id": student_id})

    if not student:
        print(f"  ⚠  No student found with ID '{student_id}'.")
        return

    print(f"  Found: {student['name']} | Current marks: {student['marks']}")
    try:
        new_marks = float(input("  New Marks (0-100): ").strip())
        if not (0 <= new_marks <= 100):
            print("  ⚠  Marks must be between 0 and 100.")
            return

        db["students"].update_one(
            {"student_id": student_id},
            {"$set": {"marks": new_marks, "grade": compute_grade(new_marks)}}
        )
        print(f"  ✅  Marks updated to {new_marks} (Grade: {compute_grade(new_marks)})")

    except ValueError:
        print("  ⚠  Invalid input. Please enter a number.")


def delete_student(db):
    """Delete a student record by student ID."""
    print("\n── Delete Record ───────────────────────")
    student_id = input("  Student ID: ").strip()
    student    = db["students"].find_one({"student_id": student_id})

    if not student:
        print(f"  ⚠  No student found with ID '{student_id}'.")
        return

    confirm = input(f"  Delete '{student['name']}'? (yes/no): ").strip().lower()
    if confirm == "yes":
        db["students"].delete_one({"student_id": student_id})
        print(f"  ✅  Record for '{student['name']}' deleted.")
    else:
        print("  ↩  Deletion cancelled.")


# ─────────────────────────────────────────
#  Helper
# ─────────────────────────────────────────

def compute_grade(marks: float) -> str:
    if marks >= 90: return "A+"
    if marks >= 80: return "A"
    if marks >= 70: return "B"
    if marks >= 60: return "C"
    if marks >= 50: return "D"
    return "F"


# ─────────────────────────────────────────
#  Menu
# ─────────────────────────────────────────

MENU = """
╔══════════════════════════════════════╗
║   🎓  Student Management System     ║
╠══════════════════════════════════════╣
║  1.  Add Student                     ║
║  2.  View All Students               ║
║  3.  Update Marks                    ║
║  4.  Delete Record                   ║
║  5.  Exit                            ║
╚══════════════════════════════════════╝
"""

def main():
    db = get_db()
    print("\n✅  Connected to MongoDB → school_db")

    while True:
        print(MENU)
        choice = input("  Enter choice (1-5): ").strip()

        if   choice == "1": add_student(db)
        elif choice == "2": view_students(db)
        elif choice == "3": update_marks(db)
        elif choice == "4": delete_student(db)
        elif choice == "5":
            print("\n  👋  Goodbye!\n")
            break
        else:
            print("  ⚠  Invalid choice. Please enter 1-5.")


if __name__ == "__main__":
    main()
