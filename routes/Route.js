const express = require('express');
const router = express.Router();
const fs = require('fs');
const student = './data.json';

// Get all students
router.get('/', (req, res) => {
    fs.readFile(student, (err, data) => {
        if (err) {
            return res.status(500).send('Error reading data');
        }
        res.json(JSON.parse(data));
    });
});


//add student
router.post('/', (req, res) => {
    fs.readFile(student, (err, data) => {
        if (err) {
            return res.status(500).send('Error reading data');
        }
        const students = JSON.parse(data);
        const newStudent = req.body;
        students.push(newStudent);
        fs.writeFile(student, JSON.stringify(students), (err) => {
            if (err) {
                return res.status(500).send('Error writing data');
            }
            res.status(201).send('Student added successfully');
        });
    });
});

//update student
router.put('/:id', (req, res) => {
    const studentId = req.params['id'];
    if (!studentId || !req.body) {
        return res.status(400).send('Student ID and data are required');
    }
    fs.readFile(student, (err, data) => {
        if (err) {
            return res.status(500).send('Error reading data');
        }
        const studentData = JSON.parse(data);
        const studentIndex = studentData.findIndex((s) => s.id == studentId);

        if (studentIndex == -1) {
            return res.status(404).send('Student not found');
        }

        studentData[studentIndex] = req.body;
        fs.writeFile(student, JSON.stringify(studentData), (err) => {
            if (err) {
                return res.status(500).send('Error writing data');
            }   
            res.send('Student data updated successfully');
        });
    });

})


//delete student 
router.delete('/:id', (req, res) => {
    const studentId = req.params['id'];
    fs.readFile(student, (err, data) => {
        if (err) {
            return res.status(500).send('Error reading data');
        }
        let studentData = JSON.parse(data);
        studentData = studentData.filter((s) => s.id != studentId);
        fs.writeFile(student, JSON.stringify(studentData), (err) => {
            if (err) {
                return res.status(500).send('Error writing data');
            }   
            res.send('Student deleted successfully');
        });
    });
})


module.exports = router;

