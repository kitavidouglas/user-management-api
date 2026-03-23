const express = require('express');
const router = express.Router();
const { validateUser } = require('../validators/userValidator');

let users = [{ id: 1, username: 'admin_user', email: 'admin@mit.edu' }];

router.get('/', (req, res) => res.json(users));

router.post('/', (req, res) => {
    const error = validateUser(req.body);
    if (error) return res.status(400).json({ error });
    const newUser = { id: users.length + 1, ...req.body };
    users.push(newUser);
    res.status(201).json(newUser);
});

router.put('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = users.findIndex(u => u.id === id);
    if (index === -1) return res.status(404).json({ error: 'User not found' });
    users[index] = { ...users[index], ...req.body };
    res.json(users[index]);
});

router.delete('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    users = users.filter(u => u.id !== id);
    res.status(204).send();
});

module.exports = router;
