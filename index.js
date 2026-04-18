// part 1 
// 1 

const express = require("express");
const fs = require("fs");

const app = express();
app.use(express.json());

const FILE_PATH = "./users.json";


app.post("/user", (req, res) => {
  const newUser = req.body;

  fs.readFile(FILE_PATH, "utf-8", (err, data) => {
    if (err) {
      return res.status(500).json({ message: "Error reading file" });
    }

    let users = [];

    if (data) {
      users = JSON.parse(data);
    }

    const emailExists = users.find((user) => user.email === newUser.email);

    if (emailExists) {
      return res.json({ message: "Email already exists." });
    }

    users.push(newUser);

    fs.writeFile(FILE_PATH, JSON.stringify(users, null, 2), (err) => {
      if (err) {
        return res.status(500).json({ message: "Error writing file" });
      }

      res.json({ message: "User added successfully." });
    });
  });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});


// 2 :

app.patch("/user/:id", (req, res) => {
  const userId = Number(req.params.id);
  const updates = req.body;

  fs.readFile(FILE_PATH, "utf-8", (err, data) => {
    if (err) {
      return res.status(500).json({ message: "Error reading file" });
    }

    let users = data ? JSON.parse(data) : [];

    const userIndex = users.findIndex((user) => user.id === userId);

    if (userIndex === -1) {
      return res.status(404).json({ message: "User not found" });
    }

    if (updates.email) {
      const emailExists = users.find(
        (user) => user.email === updates.email && user.id !== userId,
      );

      if (emailExists) {
        return res.json({ message: "Email already exists." });
      }
    }

    users[userIndex] = {
      ...users[userIndex],
      ...updates,
    };

    fs.writeFile(FILE_PATH, JSON.stringify(users, null, 2), (err) => {
      if (err) {
        return res.status(500).json({ message: "Error writing file" });
      }

      res.json({ message: "User updated successfully." });
    });
  });
});


// 3 :

app.delete("/user/:id?", (req, res) => {
  const userId = req.params.id ? Number(req.params.id) : Number(req.body.id);

  if (!userId) {
    return res.status(400).json({ message: "User ID is required" });
  }

  fs.readFile(FILE_PATH, "utf-8", (err, data) => {
    if (err) {
      return res.status(500).json({ message: "Error reading file" });
    }

    let users = data ? JSON.parse(data) : [];

    const userExists = users.find((user) => user.id === userId);

    if (!userExists) {
      return res.status(404).json({ message: "User not found" });
    }

    const updatedUsers = users.filter((user) => user.id !== userId);

    fs.writeFile(FILE_PATH, JSON.stringify(updatedUsers, null, 2), (err) => {
      if (err) {
        return res.status(500).json({ message: "Error writing file" });
      }

      res.json({ message: "User deleted successfully." });
    });
  });
});




// 4 :

app.get("/user/getByName", (req, res) => {
  const name = req.query.name;

  if (!name) {
    return res.status(400).json({ message: "Name is required" });
  }

  fs.readFile(FILE_PATH, "utf-8", (err, data) => {
    if (err) {
      return res.status(500).json({ message: "Error reading file" });
    }

    let users = data ? JSON.parse(data) : [];

    const user = users.find((u) => u.name.toLowerCase() === name.toLowerCase());

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user);
  });
});





// 5 :

app.get("/user", (req, res) => {
  fs.readFile(FILE_PATH, "utf-8", (err, data) => {
    if (err) {
      return res.status(500).json({ message: "Error reading file" });
    }

    let users = data ? JSON.parse(data) : [];

    res.json(users);
  });
});



// 6 :

app.get("/user/filter", (req, res) => {
  const minAge = Number(req.query.age);

  if (!minAge) {
    return res.status(400).json({ message: "Age is required" });
  }

  fs.readFile(FILE_PATH, "utf-8", (err, data) => {
    if (err) {
      return res.status(500).json({ message: "Error reading file" });
    }

    let users = data ? JSON.parse(data) : [];

    const filteredUsers = users.filter((user) => user.age >= minAge);

    res.json(filteredUsers);
  });
});



// 7 :


app.get("/user/:id", (req, res) => {
  const userId = Number(req.params.id);

  fs.readFile(FILE_PATH, "utf-8", (err, data) => {
    if (err) {
      return res.status(500).json({ message: "Error reading file" });
    }

    let users = data ? JSON.parse(data) : [];

    const user = users.find((u) => u.id === userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user);
  });
});

