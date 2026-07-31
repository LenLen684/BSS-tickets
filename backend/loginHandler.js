const jwt = require('jsonwebtoken');
const bcryptjs = require('bcryptjs');

// Model imports
const { User } = require("./models")

const SECRET_KEY = 'A Single Pale Rose';

exports.registerUser = async (req, res) => {
    try {
        const { username, password } = req.body;

        // Check if user already exists
        const user = await User.findOne({ username: username });
        console.log(user)
        if (user) return res.status(400).json({ success: false, message: 'User already exists' });

        // Hash the password before storing it
        const salt = await bcryptjs.genSalt(10);
        const hashedPass = await bcryptjs.hash(password, 10);

        const newUser = new User({ username: username, password: hashedPass })
        await newUser.save()
        res.status(201).json({ success: true, message: 'New user created!', newUser });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Internal server error' });
    }
};

exports.loginUser = async (req, res) => {
    try {
        const { username, password } = req.body;

        // Check if the user exists
        const user = await User.findOne({ username: username });
        if (!user) return res.status(404).json({ success: false, message: 'User not found' });

        // Verify password
        const isPassValid = await bcryptjs.compare(password, user.password);
        if (!isPassValid) {
            return res.status(404).json({ success: false, message: 'Invalid password' });
        }

        // Create a JWT token
        const payload = { username: username, id: user._id };
        const token = jwt.sign(payload, SECRET_KEY, { expiresIn: '7d' });
        res.cookie('token', token, {
            httpOnly: true,              // Blocks frontend JavaScript from reading the cookie (Mitigates XSS)l
            sameSite: 'strict',          // Blocks cross-site request forgery (CSRF) protection
            maxAge: 604800              // Cookie expiration time in milliseconds (e.g., 1 hour)
        })
        res.status(200).json({ success: true, message: 'Logged in successfully!' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Internal server error' });
    }
};

exports.loginMiddleware = async (req, res, next) => {
    console.log('Hits Middleware')
    console.log(req.cookies)
    console.log(req.headers)
    const token =  req.cookies['token'];

    // Check if token exists
    if (!token) {
        return res.status(401).json({ success: false, message: 'Nonexistent or invalid token' });
    }

    // Verify token
    jwt.verify(token, SECRET_KEY, (err, user) => {
        if (err) return res.status(403).json({ success: false, message: 'Invalid token' });

        req.user = user;
        next();
    });
};

