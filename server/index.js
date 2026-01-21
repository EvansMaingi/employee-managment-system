import express from 'express';
import cors from 'cors';

const app = express();

//app.get('/', (req, res) => {
   // res.send(`
   //     <h1>Welcome to EMS Backend!</h1>
   //     <p>Server is running successfully on port 5000 🚀</p>
   //     <p>Go build your frontend now!</p>
   // `)});

app.use(cors());
app.use(express.json());

app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
});