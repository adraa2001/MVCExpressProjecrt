// import Student from "../models/studentModel.js"

import Student from "../models/studentmodel.js"

 
 const createStudent = async(req,res)=> {
    try{
 const newStudent = await Student.create(req.body);
    res.json(newStudent)
    } catch(error){
        res.json({message:error.message})

    }
    
   
}
const DeleteStudent = async (req,res)=> {
    try{
        await Student.findByIdAndDelete(req.params.idstring)
        res.json({message:"student is deleted"})
    }catch(error){

        res.json({message:error.message})
    }
}

const getStudentbyid = async (req,res)=> {
    try {
        const student = await student.findBYID(req.params.idstudent)
        if(student){
            res.json(student)
        }
        res.json({message:"student not found"})
    }
    catch(error){

        res.json({message:error.message})
    }
}


export { createStudent,DeleteStudent,getStudentbyid};



