const BASE_URL = "/server/notes_sharing_app_function";

export async function getNotes() {
    const response = await fetch(`${BASE_URL}/notes`);
    return await response.json();
}

export async function addNote(note) {

    const response = await fetch(`${BASE_URL}/notes`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(note)
    });

    return await response.json();
}

export async function deleteNote(id) {

    const response = await fetch(`${BASE_URL}/notes/${id}`, {
        method: "DELETE"
    });

    return await response.json();
}