const assignment = {
    id:1,
    title:'NodeJS Assignment',
    description:'Created a NodeJS server with ExpressJS',
    due:'2025-10-30',
    completed:false,
    score:0
}

export default function WorkingWithObjects(app){
    app.get("/lab5/assignment", (req, res) => {
        res.json(assignment);
    });
    app.get("/lab5/assignment/title", (req, res) => {
        res.json(assignment.title);
    });
    app.get("/lab5/assignment/title/:newTitle", (req, res) => {
        const {newTitle} = req.params;
        assignment.title = newTitle;
        res.send(assignment);
    });
}