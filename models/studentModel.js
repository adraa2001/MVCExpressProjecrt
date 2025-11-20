import mongoose from "mongoose";
const studentSckema = new mongoose.Schema(
    {
        name :{
            type : String,required: true
        },
        age : {
type : Number, required : true
        },
        email: {
            type : String , required: true, unique:true
        },
        course :[ String]
             
        
    }
);
const Student = mongoose.model('students',studentSckema)
export default Student;