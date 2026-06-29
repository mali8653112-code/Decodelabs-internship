const express = require("express");

const app = express();

app.use(express.json());

const PORT = 3000;
let users = [
    {
        id: 1,
        name: "Ali",
        email: "ali@gmail.com"
    },
    {
        id: 2,
        name: "Sara",
        email: "sara@gmail.com"
    },
    {
        id: 3,
        name: "Ahmed",
        email: "ahmed@gmail.com"
    }
];
app.get("/users", (req, res) => {
    res.json(users);
});

app.get("/users/:id", (req, res) => {

    const id = Number(req.params.id);

    console.log(id);

   const user = users.find(u => u.id === id);

 if (!user) {
    return res.status(404).json({
        message: "user not found"
    });
 }

     res.json(user);

});

app.post("/users" , (req, res) => {
     const { name, email } = req.body;

     if ( !name || !email) {
        return res.status(400).json({
            message: "name and email are required"
        });
     }
  
     const newUser = {
        id: users.length + 1,
        name,
        email
     };

       users.push(newUser);
      res.status(201).json(newUser);

 });

 app.put("/users/:id", (req, res) => {
    const id = Number(req.params.id);
    const { name, email } = req.body;
    const user = users.find(u => u.id === id);

if (!name || !email) {
    return res.status(400).json({
        message: "Name and Email are required"
    });
}
const user = users.find(u => u.id === id);

    if (!user) {
        return res.status(404).json({
            message: "User not found"
        });
    }

       user.name = name;
       user.email = email;

       res.json(user);
});

app.delete("/users/:id", (req, res) => {

    const id = Number(req.params.id);

    const index = users.findIndex(u => u.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    users.splice(index, 1);

    res.json({
        message: "User deleted successfully"
    });

});

app.use((req, res) => {
    res.status(404).json({
        message: "Route Not Found"
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});