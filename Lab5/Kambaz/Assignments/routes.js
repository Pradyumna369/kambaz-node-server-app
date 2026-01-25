import * as dao from "./dao.js";
import * as assignmentsDao from "../Assignments/dao.js";

export default function AssignmentRoutes(app) {
    app.get("/api/assignments", (req, res) => {
        const assignments = dao.findAllAssignments();
        res.send(assignments);
    });

    app.get("/api/assignments/:courseId", (req, res) => {
        const {courseId} = req.params;
        const assignments = dao.findAssignmentsForCourse(courseId);
        res.send(assignments);
    });

    app.post("/api/assignments/:assignmentId", (req, res) => {
        const {assignmentId} = req.params;
        const assignment = req.body;
        const newAssignment = assignmentsDao.createAssignment({...assignment, assignmentId});
        res.send(newAssignment);
    }); 

    app.put("/api/assignments/:assignmentId", (req, res) => {
        const {assignmentId} = req.params;
        const assignmentUpdates = req.body;
        const status = dao.updateAssignment(assignmentId, assignmentUpdates);
        res.send(status);
    });

    app.delete("/api/assignments/:assignmentId", (req, res) => {
        const {assignmentId} = req.params;
        const status = dao.deleteAssignment(assignmentId);
        res.send(status);
    });
}   