import React, { useState } from "react";

function Home({ students, deleteStudent, updateStudent }) {
    const [editId, setEditId] = useState(null);
    const [student, setStudent] = useState({});

    function handleEdit(stu) {
        setEditId(stu.id);
        setStudent({ ...stu });
    }

    function handleChange(e) {
        const { name, value } = e.target;

        if (["tamil", "eng", "maths", "science", "social"].includes(name)) {
            if (value !== "" && (Number(value) < 0 || Number(value) > 100)) {
                alert(Number(value) < 0 ?
                    "Marks can't be negative" :
                    "Marks can't be greater than 100");
                return;
            }
        }

        setStudent({ ...student, [name]: value });
    }

    function handleUpdate(e) {
        e.preventDefault();

        const updatedStudent = {...student,id: editId,tamil: Number(student.tamil),eng: Number(student.eng),
                                maths: Number(student.maths),science: Number(student.science),
                                social: Number(student.social)};

        updateStudent(updatedStudent);
        alert("Student Updated Successfully!");
        setEditId(null);
    }

    return (
        <div>

            <h2>Student Records</h2>

            {students.length === 0 &&
                <p>No Records Found</p>
            }

            <table border="1" cellPadding="8">

                <thead>
                    <tr>
                        <th>Student ID</th>
                        <th>Name</th>
                        <th>Class</th>
                        <th>Reg No</th>
                        <th>Tamil</th>
                        <th>English</th>
                        <th>Maths</th>
                        <th>Science</th>
                        <th>Social Science</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>

                    {students.map((stu) => (

                        <tr key={stu.id}>

                            <td>{stu.id}</td>
                            <td>{stu.sname}</td>
                            <td>{stu.sclass}</td>
                            <td>{stu.regno}</td>
                            <td>{stu.tamil}</td>
                            <td>{stu.eng}</td>
                            <td>{stu.maths}</td>
                            <td>{stu.science}</td>
                            <td>{stu.social}</td>

                            <td>
                                <button onClick={() => handleEdit(stu)}>
                                    Edit
                                </button>

                                <button onClick={() => {
                                    if (window.confirm("Delete this student?")) {
                                        deleteStudent(stu.id);
                                    }
                                }}>
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            {editId !== null &&
                <div>
                    <h2>Edit Student</h2>

                    <form onSubmit={handleUpdate}>

                        <label>Name</label>
                        <input name="sname" value={student.sname || ""}
                            onChange={handleChange} required />
                        <br /><br />

                        <label>Class</label>
                        <input name="sclass" value={student.sclass || ""}
                            onChange={handleChange} required />
                        <br /><br />

                        <label>Reg No</label>
                        <input name="regno" value={student.regno || ""}
                            onChange={handleChange} required />
                        <br /><br />

                        {["tamil", "eng", "maths", "science", "social"].map((subject) => (

                            <div key={subject}>
                                <label>{subject}</label>
                                <input
                                    type="number"
                                    name={subject}
                                    value={student[subject] ?? ""}
                                    onChange={handleChange}
                                    min="0"
                                    max="100"
                                    required
                                />
                                <br /><br />
                            </div>

                        ))}
                        <button type="submit">Update Student</button>
                        <button type="button" onClick={() => setEditId(null)}>
                            Cancel
                        </button>
                    </form>
                </div>
            }
        </div>
    );
}
export default Home;