 require('dotenv').config();

 const express = require ('express');
 const path = require('path');
 const app = express();

 if (!process.env.PORT){
    throw new Error('The port is undefined');
 }
 const PORT = process.env.PORT;

 app.use(express.json()); //built in middleware 
 app.use(express.static(path.join(__dirname, 'public')));

 app.use((req,res,next) => {
    console.log(`${req.method} ${req.url} -${new Date()}`);
    next();
 });
/*
 app.get('/' ,(req,res) => {
    res.send('My week 2 API project');
 });
 */
/*
 app.post('/user',(req,res) => {
    console.log(req.body);
    res.json({echoed:req.body});
 });
*/
app.post('/user', (req, res) => {
  const { name, email } = req.body;


  if (!name || !email) {
    return res.status(400).json({
      error: 'Name and email are required'
    });
  }
  console.log(req.body);
  res.json({
    message: `Hello, ${name}`
  });
});

app.get('/user/:id' ,(req,res) =>{
    const id = req.params.id;
    console.log(id);
    res.send(`user ${id} profile`);
      
});

 app.listen(PORT,()=>{
    console.log(`server app listen on port ${PORT}`)
 });


