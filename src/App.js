import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './Home';
import NewStudent from './NewStudent';
import Search from './Search';
import Rank from './Rank';
import './App.css';

function App() {
    const [students, setStudents] = useState([]);
    const API = "http://localhost:3500/newstu";

    // READ
    const getStudents = async () => {
        try {
            const res = await axios.get(API);
            setStudents(res.data);
        }
        catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        getStudents();
    }, []);

    // CREATE
    const addStudent = async (newStudent) => {
        try {
            const res = await axios.post(`${API}/create`, newStudent);
            setStudents([...students, res.data]);
        }
        catch (error) {
            console.log(error);
        }
    };

    // DEL
    const deleteStudent = async (id) => {
        try {
            await axios.delete(`${API}/del/${id}`);
            setStudents(students.filter(
                (stu) => stu.id !== id
            ));
        }
        catch (error) {
            console.log(error);
        }
    };

    // UPD
    const updateStudent = async (updatedStudent) => {
        try {
            const res = await axios.put(
                `${API}/upd/${updatedStudent.id}`,
                updatedStudent
            );
            const newList = students.map((stu) =>
                stu.id === res.data.id ? res.data : stu
            );
            setStudents(newList);
        }
        catch (error) {
            console.log(error);
        }
    };

    return (
        <BrowserRouter>

            <h1>Student Management System</h1>

            <Link to="/">Home</Link> | {" "}
            <Link to="/new">New Student</Link> | {" "}
            <Link to="/rank">Rank</Link> | {" "}
            <Link to="/search">Search</Link>

            <Routes>
                <Route path="/" element={<Home
                        students={students}
                        deleteStudent={deleteStudent}
                        updateStudent={updateStudent}/>}/>

                <Route path="/new" element={
                    <NewStudent addStudent={addStudent}/>
                } />

                <Route path="/rank" element={
                    <Rank students={students} />}/>

                <Route path="/search" element={
                    <Search students={students} />}/>
            </Routes>
        </BrowserRouter>
    );
}
export default App;
