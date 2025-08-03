import React, { useEffect, useState } from "react";

function ReferencePage() {
  const [references, setReferences] = useState([]);
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [pdfLink, setPdfLink] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editedTitle, setEditedTitle] = useState("");
  const [editedUrl, setEditedUrl] = useState("");
  const [editedPdfLink, setEditedPdfLink] = useState("");

  useEffect(() => {
    fetch("http://localhost:8000/api/reference")
      .then((res) => res.json())
      .then((data) => setReferences(data))
      .catch((err) => console.error("❌ Failed to fetch references:", err));
  }, []);

  const handleAdd = () => {
    fetch("http://localhost:8000/api/reference", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, url, pdf_link: pdfLink }),
    })
      .then((res) => res.json())
      .then((newRef) => {
        setReferences([...references, newRef]);
        setTitle("");
        setUrl("");
        setPdfLink("");
      })
      .catch((err) => console.error("❌ Failed to add reference:", err));
  };

  const handleDelete = (id) => {
    fetch(`http://localhost:8000/api/reference/${id}`, {
      method: "DELETE",
    }).then(() =>
      setReferences(references.filter((ref) => ref.id !== id))
    );
  };

  const handleEdit = (ref) => {
    setEditingId(ref.id);
    setEditedTitle(ref.title);
    setEditedUrl(ref.url);
    setEditedPdfLink(ref.pdf_link);
  };

  const handleSave = (id) => {
    fetch(`http://localhost:8000/api/reference/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: editedTitle,
        url: editedUrl,
        pdf_link: editedPdfLink,
      }),
    })
      .then((res) => res.json())
      .then((updatedRef) => {
        setReferences(
          references.map((ref) =>
            ref.id === id ? updatedRef : ref
          )
        );
        setEditingId(null); // ✅ ยกเลิกโหมดแก้ไข
      })
      .catch((err) => console.error("❌ Failed to update:", err));
  };

  return (
    <div className="App" style={{ padding: "30px" }}>
      <h2>📚 รายการอ้างอิง</h2>

      <input
        placeholder="ชื่อเรื่อง"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        placeholder="URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
      />
      <input
        placeholder="PDF Link"
        value={pdfLink}
        onChange={(e) => setPdfLink(e.target.value)}
      />
      <button onClick={handleAdd}>เพิ่ม</button>

      <hr />

      {references.length === 0 ? (
        <p>ไม่มีรายการอ้างอิง</p>
      ) : (
        references.map((ref, index) => (
          <div key={ref.id} style={{ marginBottom: "10px" }}>
            {editingId === ref.id ? (
              <div>
                <input
                  value={editedTitle}
                  onChange={(e) => setEditedTitle(e.target.value)}
                />
                <input
                  value={editedUrl}
                  onChange={(e) => setEditedUrl(e.target.value)}
                />
                <input
                  value={editedPdfLink}
                  onChange={(e) => setEditedPdfLink(e.target.value)}
                />
                <button onClick={() => handleSave(ref.id)}>บันทึก</button>
                <button onClick={() => setEditingId(null)}>ยกเลิก</button>
              </div>
            ) : (
              <div>
                [{index + 1}]{" "}
                <a href={ref.url} target="_blank" rel="noopener noreferrer">
                  {ref.title}
                </a>{" "}
                (
                <a
                  href={ref.pdf_link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  PDF
                </a>
                )
                <button
                  onClick={() => handleEdit(ref)}
                  style={{ marginLeft: "10px" }}
                >
                  แก้ไข
                </button>
                <button
                  onClick={() => handleDelete(ref.id)}
                  style={{ marginLeft: "5px", color: "red" }}
                >
                  ลบ
                </button>
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
}

export default ReferencePage;
