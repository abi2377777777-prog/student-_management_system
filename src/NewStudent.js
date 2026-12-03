import React, { useState } from "react";

function NewStudent({ addStudent }) {
    const [sname, setSname] = useState("");
    const [sclass, setSclass] = useState("");
    const [regno, setRegno] = useState("");
    const [tamil, setTamil] = useState("");
    const [eng, setEng] = useState("");
    const [maths, setMaths] = useState("");
    const [science, setScience] = useState("");
    const [social, setSocial] = useState("");

    function handleMark(value, setter) {
        if (value === "") {
            setter("");
            return;
        }
        const mark = Number(value);

        if (mark < 0) {
            alert("Marks can't be negative");
        }
        else if (mark > 100) {
            alert("Marks can't be greater than 100");
        }
        else {
            setter(value);
        }
    }

    function handleSubmit(e) {

        e.preventDefault();

        const marks = [tamil, eng, maths, science, social];

        if (marks.some(mark => mark === "")) {
            alert("Please enter all subject marks");
            return;
        }

        const newStudent = {sname: sname,sclass: sclass,regno: regno,tamil: Number(tamil),eng: Number(eng),
                            maths: Number(maths),science: Number(science),social: Number(social)};

        addStudent(newStudent);
        alert("Student Added Successfully!");
        setSname("");
        setSclass("");
        setRegno("");
        setTamil("");
        setEng("");
        setMaths("");
        setScience("");
        setSocial("");
    }
    return (
        <div>
            <h2>New Student Registration</h2>
            <form onSubmit={handleSubmit}>
                <label>Student Name</label>
                <input type="text" value={sname}
                    onChange={(e) => setSname(e.target.value)}
                    required />
                <br /><br />

                <label>Class</label>
                <input type="text" value={sclass}
                    onChange={(e) => setSclass(e.target.value)}
                    required />
                <br /><br />

                <label>Register Number</label>
                <input type="text" value={regno}
                    onChange={(e) => setRegno(e.target.value)}
                    required />
                <br /><br />

                <label>Tamil</label>
                <input type="number" value={tamil}
                    onChange={(e) => handleMark(e.target.value, setTamil)}
                    required />
                <br /><br />

                <label>English</label>
                <input type="number" value={eng}
                    onChange={(e) => handleMark(e.target.value, setEng)}
                    required />
                <br /><br />

                <label>Maths</label>
                <input type="number" value={maths}
                    onChange={(e) => handleMark(e.target.value, setMaths)}
                    required />
                <br /><br />

                <label>Science</label>
                <input type="number" value={science}
                    onChange={(e) => handleMark(e.target.value, setScience)}
                    required />
                <br /><br />

                <label>Social Science</label>
                <input type="number" value={social}
                    onChange={(e) => handleMark(e.target.value, setSocial)}
                    required />
                <br /><br />

                <button type="submit">Add Student</button>
            </form>
        </div>
    );
}
export default NewStudent;