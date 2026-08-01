import "./NoteCard.css";

export default function NoteCard({
    note,
    onDelete
}) {

    return (

        <div className="card">

            <h2>{note.title}</h2>

            <span>{note.subject}</span>

            <p><strong>Department:</strong> {note.department}</p>

            <p><strong>Semester:</strong> {note.semester}</p>

            <p>{note.description}</p>

            <div
                style={{
                    display: "flex",
                    gap: "10px",
                    marginTop: "20px"
                }}
            >

                <button
                    onClick={() => window.open(note.file_url, "_blank")}
                >
                    📄 Open
                </button>

                <button
                    style={{
                        background: "#dc2626"
                    }}
                    onClick={() => onDelete(note.ROWID)}
                >
                    🗑 Delete
                </button>

            </div>

        </div>

    );

}