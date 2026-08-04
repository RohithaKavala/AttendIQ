from sqlalchemy import Column, Integer, String, DateTime, ForeignKey
from database import engine
from sqlalchemy.orm import declarative_base
from datetime import datetime

Base = declarative_base()

# Student Table
class Student(Base):
    __tablename__ = "students"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)

# Session Table
class Session(Base):
    __tablename__ = "sessions"

    id = Column(String, primary_key=True, index=True)
    created_at = Column(DateTime, default=datetime.now)

# Attendance Table
class Attendance(Base):
    __tablename__ = "attendance"

    id = Column(Integer, primary_key=True, index=True)
    student_name = Column(String)
    session_id = Column(String)
    time = Column(DateTime, default=datetime.now)

# Create tables
Base.metadata.create_all(bind=engine)