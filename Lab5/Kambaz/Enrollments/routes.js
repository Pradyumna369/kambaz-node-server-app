import * as dao from "./dao.js";

export default function EnrollmentRoutes(app) {
    app.post("/api/users/enrollments/:userId/:courseId", (req, res) => {
        const {userId, courseId} = req.params;
        dao.enrollUserInCourse(userId, courseId);
        res.sendStatus(200);
    });

    app.delete("/api/users/enrollments/:userId/:courseId", (req, res) => {
        const {userId, courseId} = req.params;
        try{
            dao.unenrollUserFromCourse(userId, courseId);
            res.sendStatus(200);
        } catch (e) {
            res.status(500).json({error: e.message});
        }
    });

    app.get("/api/users/enrollments/:userId", (req, res) => {
        const {userId} = req.params;
        const enrollments = dao.findEnrollmentsForUser(userId);
        res.send(enrollments);
    });

    app.get("/api/courses/enrollments/:courseId", (req, res) => {
        const {courseId} = req.params;
        const enrollments = dao.findEnrollmentsForCourse(courseId);
        res.send(enrollments);
    });
}