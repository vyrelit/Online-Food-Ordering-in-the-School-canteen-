
const express =require('express');
const path =require('path');
const app =express();
 app.use(express.json());
 app.use(express.static(path.join(__dirname, '..')));

 app.post('/pay', (req, res) =>  {
     console.log(req.body);
     res.json({message: 'payment received for '  +req.body.name});
 });

 app.listen(3000, () => {
    console.log('server running on port 3000');
 });
