import express from "express";
import mongoose from "mongoose";
import cors from "cors";

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
mongoose.set("bufferCommands", false);

mongoose
  .connect("mongodb://127.0.0.1:27017/FrameworkDB", {
    serverSelectionTimeoutMS: 3000,
  })
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

const StudentSchema = new mongoose.Schema(
  {
    email: String,
    password: String,
    firstName: String,
    lastName: String,
    first_name: String,
    last_name: String,
    gender: String,
    studentStatus: String,
    status: String,
    active: { type: Boolean, default: true },
    score: { type: Number, default: 0 },
    DateOfBirth: Date,
    dateOfBirth: Date,
    photo: String,
    phone: String,
    address: String,
    dob: String,
    class: String,
  },
  { timestamps: true }
);

const Student = mongoose.model("Student", StudentSchema);

function normalizeStudentPayload(body) {
  return {
    ...body,
    firstName: body.firstName || body.first_name || "",
    lastName: body.lastName || body.last_name || "",
    first_name: body.first_name || body.firstName || "",
    last_name: body.last_name || body.lastName || "",
    studentStatus: body.studentStatus || body.status || "Single",
    active: body.active ?? true,
    score: Number(body.score) || 0,
    DateOfBirth: body.DateOfBirth || body.dateOfBirth || body.dob || undefined,
  };
}

async function createStudent(req, res) {
  try {
    const student = new Student(normalizeStudentPayload(req.body));
    await student.save();
    res.status(201).json({ message: "Student saved!", student });
  } catch (err) {
    res.status(500).json({ message: "Failed to save student", error: err.message });
  }
}

async function getStudents(_req, res) {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (err) {
    res.status(500).json({ message: "Failed to load students", error: err.message });
  }
}

async function getStudent(req, res) {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ message: "Student not found" });
    res.json(student);
  } catch (err) {
    res.status(500).json({ message: "Failed to load student", error: err.message });
  }
}

async function updateStudent(req, res) {
  try {
    const updatedStudent = await Student.findByIdAndUpdate(
      req.params.id,
      normalizeStudentPayload(req.body),
      { new: true }
    );
    if (!updatedStudent) return res.status(404).json({ message: "Student not found" });
    res.json(updatedStudent);
  } catch (err) {
    res.status(500).json({ message: "Failed to update student", error: err.message });
  }
}

async function deleteStudent(req, res) {
  try {
    const deletedStudent = await Student.findByIdAndDelete(req.params.id);
    if (!deletedStudent) return res.status(404).json({ message: "Student not found" });
    res.json({ message: "Student deleted" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete student", error: err.message });
  }
}

async function loginStudent(req, res) {
  try {
    const email = String(req.body.email || "").trim().toLowerCase();
    const password = String(req.body.password || "");
    const student = await Student.findOne({ email });

    if (!student || student.password !== password) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    res.json({
      message: "Login successful",
      token: `local-dev-token-${student._id}`,
      student,
    });
  } catch (err) {
    res.status(500).json({ message: "Login failed", error: err.message });
  }
}

app.post("/students", createStudent);
app.get("/students", getStudents);
app.get("/students/:id", getStudent);
app.put("/students/:id", updateStudent);
app.delete("/students/:id", deleteStudent);

app.post("/api/auth/register", createStudent);
app.post("/api/auth/login", loginStudent);
app.post("/api/students", createStudent);
app.get("/api/students", getStudents);
app.get("/api/students/:id", getStudent);
app.put("/api/students/:id", updateStudent);
app.delete("/api/students/:id", deleteStudent);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
