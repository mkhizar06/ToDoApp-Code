import express from 'express';
import dotenv from 'dotenv/config';
import mongoose from 'mongoose';


// Instaniate the express app
const app = express();

// Configuration of ejs
app.set("view engine", "ejs");

// Static Server files of public folder
app.use(express.static("public"));
app.use(express.urlencoded({extended:true})); //to get the data from the form

let databaseConnection;

async function connectDatabase() {
  if (mongoose.connection.readyState === 1) return;

  if (!databaseConnection) {
    databaseConnection = mongoose.connect(process.env.MONGO_URI);
  }

  await databaseConnection;
}

app.use(async (req, res, next) => {
  try {
    await connectDatabase();
    next();
  } catch (error) {
    console.error("Error while connecting to database:", error);
    res.status(500).send("Database connection failed");
  }
});

// Creating Schema
const todoSchema = new mongoose.Schema({
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      default: "",
      trim: true,
    },
    date: {
      type: Date,
      default: Date.now,
    },
  });

  const Todo = mongoose.model("Todo",todoSchema);




const todos = [
    {
        _id: 1,
        title: "COMPLETE WAD TASK",
        description: "WAD session task no.3",
        date : new Date().toLocaleDateString(),
    },
    {
        _id: 2,
        title: "CALISTHENICS",
        description: "4 sets of pullups, 10-12 reps each",
        date : new Date().toLocaleDateString(),
    },
    {
        _id: 3,
        title: "SC MVC Implementation",
        description: "Complete the work and merge it to the main branch",
        date : new Date().toLocaleDateString(),
    },
    {
        _id: 4,
        title: "Github",
        description: "At least 1 commit per day",
        date : new Date().toLocaleDateString(),
    },
];



// API routes/endpoints
// Methods : GET, POST, PUT, DELETE, PATCH (functions)

// app.get('/', (req,res)=>{   //inside get we will pass the route/path and a callback function which will be executed.
//     res.send(`<h1>Hello World</h1>`);
// });


// app.get("/", (req,res)=>{
//     res.render("index",{todos}); //renders index.EJS
// });

// app.get("/users", (req,res)=>{
//     res.json("Users");
// });



 // 1. Read All

// api endpoints
app.get("/", async (req, res) => {
  const todos = await Todo.find();
  res.render("index", { todos });
});

app.get("/create", async (req, res) => {
  const todo = {
    title: req.body.title,
    description: "Add a Description.....",
  };

  await Todo.create(todo);
  res.json("todo created");
}); 


// 2. Create
app.post("/todo", async (req, res) => {
  await Todo.create({
    title: req.body.title?.trim(),
    description: req.body.description?.trim(),
  });
  res.redirect("/");
});


// 3. Update Todo
app.post("/todo/:id", async (req, res) => {
  try {
    await Todo.findByIdAndUpdate(req.params.id, {
      title: req.body.title?.trim(),
      description: req.body.description?.trim(),
    });
    res.redirect("/");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error updating todo");
  }
});

// 4. Delete Todo
app.delete("/todo/:id", async (req, res) => {
  try {
    await Todo.findByIdAndDelete(req.params.id);
    res.status(200).json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false });
  }
});

if (!process.env.VERCEL) {
  connectDatabase()
    .then(() => {
      console.log("connected to database");
      app.listen(4000, () =>
        console.log("Server is running at http://localhost:4000"),
      );
    })
    .catch((error) =>
      console.error(`${error}: error while connecting to database`),
    );
}

export default app;