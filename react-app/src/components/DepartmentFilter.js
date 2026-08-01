import "./DepartmentFilter.css";

export default function DepartmentFilter({
    department,
    setDepartment,
    semester,
    setSemester
}) {

    return (

        <div className="department-filter">

            <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
            >
                <option value="All">All Departments</option>
                <option value="CSE">CSE</option>
                <option value="IT">IT</option>
                <option value="ECE">ECE</option>
                <option value="EEE">EEE</option>
                <option value="MECH">MECH</option>
                <option value="CIVIL">CIVIL</option>
            </select>

            <select
                value={semester}
                onChange={(e) => setSemester(e.target.value)}
            >
                <option value="All">All Semesters</option>
                <option value="1">Semester 1</option>
                <option value="2">Semester 2</option>
                <option value="3">Semester 3</option>
                <option value="4">Semester 4</option>
                <option value="5">Semester 5</option>
                <option value="6">Semester 6</option>
                <option value="7">Semester 7</option>
                <option value="8">Semester 8</option>
            </select>

        </div>

    );

}