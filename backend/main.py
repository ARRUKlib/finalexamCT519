from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List
import psycopg2
import os

app = FastAPI()

# ✅ Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ✅ ฟังก์ชันเชื่อมต่อฐานข้อมูลใหม่ทุกครั้ง
def get_db_connection():
    return psycopg2.connect(
        host=os.getenv("POSTGRES_HOST", "localhost"),
        database=os.getenv("POSTGRES_DB", "finalexam_db"),
        user=os.getenv("POSTGRES_USER", "postgres"),
        password=os.getenv("POSTGRES_PASSWORD", "postgres")
    )

# ✅ Pydantic Model
class Reference(BaseModel):
    id: int = None
    title: str
    url: str = None
    pdf_link: str = None

# ✅ GET - ดึงข้อมูลทั้งหมด
@app.get("/api/reference", response_model=List[Reference])
def get_references():
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM reference")
    rows = cursor.fetchall()
    conn.close()
    return [Reference(id=row[0], title=row[1], url=row[2], pdf_link=row[3]) for row in rows]

# ✅ POST - เพิ่มรายการอ้างอิงใหม่
@app.post("/api/reference", response_model=Reference)
def add_reference(ref: Reference):
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute(
        "INSERT INTO reference (title, url, pdf_link) VALUES (%s, %s, %s) RETURNING id",
        (ref.title, ref.url, ref.pdf_link)
    )
    ref.id = cursor.fetchone()[0]
    conn.commit()
    conn.close()
    return ref

# ✅ DELETE - ลบรายการอ้างอิง
@app.delete("/api/reference/{ref_id}")
def delete_reference(ref_id: int):
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("DELETE FROM reference WHERE id = %s", (ref_id,))
    conn.commit()
    conn.close()
    return {"message": "Deleted successfully"}

# ✅ PUT - แก้ไขรายการอ้างอิง
@app.put("/api/reference/{ref_id}", response_model=Reference)
def update_reference(ref_id: int, updated_ref: Reference):
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute(
        "UPDATE reference SET title = %s, url = %s, pdf_link = %s WHERE id = %s",
        (updated_ref.title, updated_ref.url, updated_ref.pdf_link, ref_id)
    )
    conn.commit()
    conn.close()
    return {**updated_ref.dict(), "id": ref_id}
