from fastapi import FastAPI, Form
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import qrcode
from fastapi.responses import FileResponse, HTMLResponse
import uuid
from datetime import datetime, timedelta

from database import SessionLocal
from models import Attendance

# ✅ Configuration Constants
FRONTEND_URL = "http://localhost:8080"

# Request model for attendance
class AttendanceRequest(BaseModel):
    student_name: str
    session_id: str

app = FastAPI()

# ✅ CORS Configuration - Allow all origins for mobile access
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Store sessions (temporary)
active_sessions = {}

@app.get("/")
def home():
    return {"message": "AttendIQ backend is running"}

# ✅ Generate QR
@app.get("/generate-qr")
def generate_qr():
    session_id = str(uuid.uuid4())

    active_sessions[session_id] = {
        "created_at": datetime.now(),
        "students": []
    }

    qr_link = f"{FRONTEND_URL}/student?session_id={session_id}"
    
    return {
        "session_id": session_id,
        "qr_link": qr_link
    }

# ✅ Scan page
@app.get("/scan", response_class=HTMLResponse)
def scan_qr(session_id: str):
    return f"""
    <html>
        <body>
            <h2>AttendIQ Attendance</h2>
            <form action="/mark-attendance" method="post">
                <input type="hidden" name="session_id" value="{session_id}">
                <input type="text" name="student_name" placeholder="Enter your name" required>
                <button type="submit">Mark Attendance</button>
            </form>
        </body>
    </html>
    """

# ✅ Mark attendance + save to DB
@app.post("/mark-attendance")
def mark_attendance(request: AttendanceRequest):
    student_name = request.student_name
    session_id = request.session_id
    
    if session_id not in active_sessions:
        return {"error": "Invalid session"}

    # ⏱️ Expiry check (30 sec)
    session_time = active_sessions[session_id]["created_at"]
    if datetime.now() > session_time + timedelta(seconds=30):
        return {"error": "QR expired"}

    # ❌ Duplicate check
    if student_name in active_sessions[session_id]["students"]:
        return {"message": "Already marked"}

    # ✅ Save in database
    db = SessionLocal()

    new_entry = Attendance(
        student_name=student_name,
        session_id=session_id
    )

    db.add(new_entry)
    db.commit()
    db.close()

    # also keep in memory
    active_sessions[session_id]["students"].append(student_name)

    return {"message": f"{student_name} marked present"}

# ✅ Get attendance (memory)
@app.get("/attendance/{session_id}")
def get_attendance(session_id: str):
    if session_id not in active_sessions:
        return {"error": "Session not found"}

    return {
        "session_id": session_id,
        "students": active_sessions[session_id]["students"]
    }

# ✅ Get all attendance records from database
@app.get("/attendance")
def get_all_attendance():
    db = SessionLocal()
    try:
        attendance_records = db.query(Attendance).all()
        attendance_list = [
            {
                "student_name": record.student_name,
                "session_id": record.session_id,
                "time": record.time.strftime("%Y-%m-%d %H:%M:%S") if record.time else "N/A"
            }
            for record in attendance_records
        ]
        return {"attendance": attendance_list}
    finally:
        db.close()