import "./UploadModal.css";

export default function UploadModal({
    open,
    setOpen,
    formData,
    setFormData,
    addNote
}) {

    if (!open) return null;

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    return (

        <div className="overlay">

            <div className="modal">

                <h2>📚 Upload Notes</h2>

                <input
                    type="text"
                    name="title"
                    placeholder="Title"
                    value={formData.title}
                    onChange={handleChange}
                />

                <input
                    type="text"
                    name="subject"
                    placeholder="Subject"
                    value={formData.subject}
                    onChange={handleChange}
                />

                <input
                    type="text"
                    name="department"
                    placeholder="Department (CSE, IT, ECE...)"
                    value={formData.department}
                    onChange={handleChange}
                />

                <input
                    type="number"
                    name="semester"
                    placeholder="Semester"
                    value={formData.semester}
                    onChange={handleChange}
                />

                <textarea
                    name="description"
                    rows="4"
                    placeholder="Description"
                    value={formData.description}
                    onChange={handleChange}
                />

                <input
                    type="url"
                    name="file_url"
                    placeholder="Paste Google Drive / PDF Link"
                    value={formData.file_url}
                    onChange={handleChange}
                />

                <small
                    style={{
                        color: "#a0aec0",
                        display: "block",
                        marginTop: "8px",
                        marginBottom: "20px",
                        lineHeight: "1.5"
                    }}
                >
                    Upload your PDF to <b>Google Drive</b>, set it to
                    <b> "Anyone with the link"</b>, then paste the sharing
                    link above.
                </small>

                <div className="buttons">

                    <button
                        className="cancel"
                        onClick={() => setOpen(false)}
                    >
                        Cancel
                    </button>

                    <button
                        className="upload"
                        onClick={addNote}
                    >
                        Upload Notes
                    </button>

                </div>

            </div>

        </div>

    );

}