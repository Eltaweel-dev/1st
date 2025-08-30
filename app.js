const express = require("express");
const bcrypt = require("bcrypt");
const mongoose = require("mongoose");
const { error } = require("console");
const path = require("path");
const app = express();
const port = process.env.port || 5000;
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));

mongoose
  .connect(
    "mongodb+srv://eltaweelmalek2:obedW4sNwcbYyBNI@cluster0.b1rne9m.mongodb.net/CRUD?retryWrites=true&w=majority&appName=Cluster0"
  )
  .then(() => {
    console.log("http://localhost:5000/");
  })
  .catch((error) => console.log(error));

const adminSchema = new mongoose.Schema({
  password: {
    type: String,
    required: true,
  },
});

const Admin = mongoose.model("Admin", adminSchema);
app.use(express.json());

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "login.html"));
});


app.post("/login", async (req, res) => {
  try {
    const { password } = req.body;
    const findAdmin = await Admin.findOne()
    if(!findAdmin){
        return res.status(400).json({message: "No Admin"})
    }
    const passwordMatch = await bcrypt.compare(String(password),String(findAdmin.password));
    if (passwordMatch) {
        app.use(express.static(path.join(__dirname, "public2")));
      res.status(200).sendFile(path.join(__dirname, "public2" , "index.html"));
    } else {
      console.log("wrong email or password");
      res.status(400).json("wrong email or password");
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
});

app.listen(port, () => {
  console.log("Server is running on port 5000");
});
