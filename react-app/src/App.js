import { useState, useEffect } from "react";

import "./App.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SearchBar from "./components/SearchBar";
import DepartmentFilter from "./components/DepartmentFilter";
import NotesGrid from "./components/NotesGrid";
import Footer from "./components/Footer";
import UploadModal from "./components/UploadModal";

import {
    getNotes,
    addNote,
    deleteNote
} from "./api/Catalyst";

function App() {

    const [notes, setNotes] = useState([]);

    const [search, setSearch] = useState("");

    const [department, setDepartment] = useState("All");

    const [semester, setSemester] = useState("All");

    const [open, setOpen] = useState(false);

    const [formData, setFormData] = useState({
        title: "",
        subject: "",
        department: "",
        semester: "",
        description: "",
        file_url: ""
    });

    useEffect(() => {
        loadNotes();
    }, []);

    async function loadNotes() {

        try {

            const data = await getNotes();

            setNotes(data);

        } catch (err) {

            console.error(err);

        }

    }

    async function handleAddNote() {

        if (!formData.title) {

            alert("Please enter a title");

            return;

        }

        try {

            await addNote(formData);

            setOpen(false);

            setFormData({
                title: "",
                subject: "",
                department: "",
                semester: "",
                description: "",
                file_url: ""
            });

            loadNotes();

        } catch (err) {

            console.error(err);

            alert("Failed to upload note");

        }

    }

    async function handleDeleteNote(id) {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this note?"
        );

        if (!confirmDelete) return;

        try {

            await deleteNote(id);

            loadNotes();

        } catch (err) {

            console.error(err);

            alert("Failed to delete note.");

        }

    }

    const filtered = notes.filter((note) => {

        const matchTitle =
            note.title.toLowerCase().includes(search.toLowerCase());

        const matchDepartment =
            department === "All" ||
            note.department === department;

        const matchSemester =
            semester === "All" ||
            String(note.semester) === semester;

        return (
            matchTitle &&
            matchDepartment &&
            matchSemester
        );

    });

    return (

        <>

            <Navbar />

            <Hero setOpen={setOpen} />

            <SearchBar
                search={search}
                setSearch={setSearch}
            />

            <DepartmentFilter
                department={department}
                setDepartment={setDepartment}
                semester={semester}
                setSemester={setSemester}
            />

            <NotesGrid
                notes={filtered}
                onDelete={handleDeleteNote}
            />

            <Footer />

            <UploadModal
                open={open}
                setOpen={setOpen}
                formData={formData}
                setFormData={setFormData}
                addNote={handleAddNote}
            />

        </>

    );

}

export default App;