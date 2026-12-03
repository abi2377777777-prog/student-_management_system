import React, { useState } from "react";

function Search({ students }) {
    const [searchText, setSearchText] = useState("");
    const result = students.filter((stu) =>

        String(stu.id).toLowerCase().includes(searchText.toLowerCase()) ||
        stu.sname.toLowerCase().includes(searchText.toLowerCase()) ||
        stu.sclass.toLowerCase().includes(searchText.toLowerCase()) ||
        stu.regno.toLowerCase().includes(searchText.toLowerCase())
    );

    return (
        <div>
            <h2>Search Student</h2>
            <input
                type="text"
                placeholder="Enter ID, name, class or regno"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
            />
            <br /><br />

            {result.length === 0 &&
                <p>No Student Found</p>
            }

            {result.map((stu) => (
                <div key={stu.id}>
                    <p>Student ID: {stu.id}</p>
                    <p>Name: {stu.sname}</p>
                    <p>Class: {stu.sclass}</p>
                    <p>Reg No: {stu.regno}</p>
                    <p>Tamil: {stu.tamil}</p>
                    <p>English: {stu.eng}</p>
                    <p>Maths: {stu.maths}</p>
                    <p>Science: {stu.science}</p>
                    <p>Social Science: {stu.social}</p>
                    <hr />
                </div>
            ))}
        </div>
    );
}
export default Search;