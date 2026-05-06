const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const db = require('./db');

const app = express();
const port = 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static('public'));
app.use(bodyParser.urlencoded({ extended: false }));

// READ
app.get('/', (req, res) => {
    db.query('SELECT * FROM users', (err, results) => {
        if (err) {
            console.log("DB ERROR:", err);
            return res.send("Database error");
        }
        res.render('index', { users: results });
    });
});

// CREATE
app.get('/add', (req, res) => {
    res.render('add');
});

app.post('/add', (req, res) => {
    const { name, email } = req.body;
    db.query('INSERT INTO users SET ?', { name, email }, (err) => {
        if (err) {
            console.log("INSERT ERROR:", err);
            return res.send("Insert error");
        }
        res.redirect('/');
    });
});

// UPDATE
app.get('/edit/:id', (req, res) => {
    const id = req.params.id;
    db.query('SELECT * FROM users WHERE id = ?', [id], (err, results) => {
        if (err) {
            console.log("SELECT ERROR:", err);
            return res.send("Error ambil data");
        }
        res.render('edit', { users: results[0] });
    });
});

app.post('/edit/:id', (req, res) => {
    const { name, email } = req.body;
    const id = req.params.id;

    db.query(
        'UPDATE users SET name = ?, email = ? WHERE id = ?',
        [name, email, id],
        (err) => {
            if (err) {
                console.log("UPDATE ERROR:", err);
                return res.send("Update error");
            }
            res.redirect('/');
        }
    );
});

// DELETE
app.get('/delete/:id', (req, res) => {
    const id = req.params.id;
    db.query('DELETE FROM users WHERE id = ?', [id], (err) => {
        if (err) {
            console.log("DELETE ERROR:", err);
            return res.send("Delete error");
        }
        res.redirect('/');
    });
});

// SERVER
app.listen(port, () => {
    console.log(`App running at http://localhost:${port}`);
});