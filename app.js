const express = require('express');
const cors = require('cors');
const app = express();
const { consumeToken, getTokenCount } = require('./src/tokenbucketalgo')
// import { consumeToken, getTokenCount } from './src/tokenbucketalgo.js';
app.use(cors());
app.use(express.json());

const rateLimitMiddleware = (req, res, next) => {
    if (consumeToken()) {
        next(); // Token consumed, allow request
    } else {
        res.status(429).json({
            error: "Rate limit exceeded",
            message: "Too many requests. Please try again later.",
            tokensRemaining: getTokenCount()
        });
    }
};

app.get('/limited',rateLimitMiddleware,  (req,res) => {
    console.log("whoa")
    res.status(200).json({
        msg: "I am limited",
        tokensRemaining: getTokenCount()
    });
})

app.get('/unlimited', (req,res) => {    
    res.status(200).json({msg:"Unlimited! Let's go"});
})
app.listen(3000, () => {
    console.log("hey");
})