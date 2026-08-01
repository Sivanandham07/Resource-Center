import NoteCard from "./NoteCard";

export default function NotesGrid({
    notes,
    onDelete
}) {

    return (

        <div className="grid">

            {notes.map((note) => (

                <NoteCard
                    key={note.ROWID}
                    note={note}
                    onDelete={onDelete}
                />

            ))}

        </div>

    );

}