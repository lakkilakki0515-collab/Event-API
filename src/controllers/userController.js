import database from "../database/memory.js"
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export const register = async (req, res) => {
    const { name, email, password ,role } = req.body;

    if(database.users.find(user => user.email === email)) {
        return  res.status(400).json({ message: 'Email already in use' });
    }

    const hashed = await bcrypt.hash(password, 10);

    const newUser = {
        id: database.users.length + 1,
        name,
        email,
        password:hashed,
        role: role || 'Attendee',
    };

    database.users.push(newUser);
    res.status(201).json({ message: 'User registered' , user: newUser  });
    };

    export const login = async (req, res) => {
    const { email, password } = req.body;
    const user = database.users.find(u => u.email === email);
    if (!user)
        return res.status(400).json({ message: 'Invalid email '});

    const match = await bcrypt.compare(password, user.password);
    if (!match)
        return res.status(400).json({ message: 'Invalid password'});

    const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.json({ message: 'Login successful', token });
};
