function List() {

    const students = [
        { name: "Banu", marks: 90 },
        { name: "Keerthi", marks: 45 },
        { name: "Iniyan", marks: 75 }
    ];

    return (
        <ul>
            {students.map((student) => (
                <li
                    key={student.name}
                    style={{
                        color: student.marks >= 50 ? "green" : "red"
                    }}
                >
                    {student.name} - {student.marks}
                </li>
            ))}
        </ul>
    );
}

export default List;