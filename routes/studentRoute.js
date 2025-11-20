import { Router } from "express";
import { createStudent,DeleteStudent } from "../controllers/studentController.js";

const route = Router();
route.post("/students",createStudent )
route.delete("/students/:idstring",DeleteStudent)
route.get("/students/:idstudent",getStudentbyid)
export default route ;