import express from 'express';
import database from './config/db.js';
import Student from './models/studentmodel.js';
import studentroute from './routes/studentRoute.js';

const app = express();
const port = 3000;
app.use(express.json())
app.use(studentroute)
app.get('/tt',async(req, res)=> {
const students= await Student.find();
res.json(students);
}); 
app.get("/",(req ,res )=>{ 
    res.json({ 
        mess
    })
})
app.listen(port, ()=> {
console.log('serveur is running on port 3000');
});
