import express from 'express';
import Hello from './Hello.js';
import Lab5 from './Lab5/index.js';
import dotenv from "dotenv";
import PathParameters from './Lab5/PathParameters.js';
import WorkingWithObjects from './Lab5/WorkingWithObjets.js';
import WorkingWithArrays from './Lab5/WorkingWithArrays.js';
import UserRoutes from './Lab5/Kambaz/Users/routes.js';
import cors from "cors";
import session from 'express-session';
import "dotenv/config";
import CourseRoutes from './Lab5/Kambaz/Courses/routes.js';
import ModuleRoutes from './Lab5/Kambaz/Modules/routes.js';
import AssignmentRoutes from './Lab5/Kambaz/Assignments/routes.js';
import EnrollmentRoutes from './Lab5/Kambaz/Enrollments/routes.js';
dotenv.config();
const app = express();
app.use(cors({
    credentials: true,
    origin: process.env.NETLIFY_URL || "http://localhost:3000",
}));
const sessionOptions = {
    secret: "any string",
    resave: false,
    saveUnitialized: false,
};
if (process.env.NODE_ENV !== "development") {
    sessionOptions.proxy = true;
    sessionOptions.cookie = {
        sameSite: "none",
        secure: true,
        domain: process.env.NODE_SERVER_DOMAIN,
    };
}
app.use(
    session(sessionOptions)
);
app.use(express.json());
UserRoutes(app);
Lab5(app);
Hello(app);
PathParameters(app);
WorkingWithObjects(app);
WorkingWithArrays(app);
CourseRoutes(app);
ModuleRoutes(app);
AssignmentRoutes(app);
EnrollmentRoutes(app);
app.listen(process.env.PORT || 4000)