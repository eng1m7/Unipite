
const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const port = 3000;

app.use(cors());
app.use(bodyParser.json());

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root', 
    password: '', 
    database: 'login_unipite'
});

db.connect(err => {
    if (err) console.log('❌ Database connection failed:', err);
    else console.log('✅ Connected to MySQL database');
});

app.post('/login', (req, res) => {
    const { username, password } = req.body;

    if(!username || !password) {
        return res.status({status:'missing_fields', message: 'All fields are required' });
    }

    const checkUserQuery = 'SELECT * FROM test WHERE username = ?';
    db.query(checkUserQuery, [username], (err, results) => {
        if (err) return res.status(500).send({ message: 'Server error' });

        if (results.length === 0) {
            return res.send({ status: 'no_user', message: 'You don’t have an account' });
        }
       

        const user = results[0];

        if(user.password !== password) {
            return res.send({ status: 'wrong_pass', message: 'Wrong password' });
        }

        res.send({ status: 'success', message: 'Login successful' });
    });
});



app.listen(port, () => {
    console.log(`🚀 Server running on port ${port}`);
});

