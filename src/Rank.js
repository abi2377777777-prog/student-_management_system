import React from "react";

function Rank({ students }) {
    const rankedStudents = students.map((stu) => {
        const total =Number(stu.tamil) +Number(stu.eng) +Number(stu.maths) +Number(stu.science) +Number(stu.social);
        const percentage = (total / 500) * 100;

        return {
            ...stu,
            total: total,
            percentage: percentage
        };
    }).sort((a, b) => b.total - a.total);

    return (
        <div>
            <h2>Student Ranking</h2>
            <table border="1" cellPadding="8">
                <thead>
                    <tr>
                        <th>Rank</th>
                        <th>Name</th>
                        <th>Class</th>
                        <th>Reg No</th>
                        <th>Total Marks</th>
                        <th>Percentage</th>
                    </tr>
                </thead>
                <tbody>

                    {rankedStudents.map((stu, index) => (
                        <tr key={stu.id}>
                            <td>{index + 1}</td>
                            <td>{stu.sname}</td>
                            <td>{stu.sclass}</td>
                            <td>{stu.regno}</td>
                            <td>{stu.total} / 500</td>
                            <td>{stu.percentage}%</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
export default Rank;