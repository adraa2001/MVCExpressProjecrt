import mongoose from "mongoose";
const dbconnexion = process.env.DATABASE_CONNECTION_STRING;
const database= mongoose.connect(dbconnexion,{
    useNewUrlParser: true, 
    useUnifiedTopology: true 
})
.then(()=> console.log("dbconnexion true"));
export default database;