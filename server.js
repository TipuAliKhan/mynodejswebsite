const express = require("express");
const connectDB = require("./config/db");
const Hero = require("./models/heroModel");
require("dotenv").config();
    
const app = express();
app.use(express.json());

connectDB();

app.get("/superheroes", async (req, res) => {
  try{
    const heroes = await Hero.find();
    res.status(200).json({ message: "Superheroes", data: heroes });
  }catch(error){
    console.log(error);
    res.status(500).json({ message: error.message });
  }
});

app.get("/superheroes/:id", async (req, res) => {
  try{
    const { id } = req.params;
    const hero = await Hero.findById(id);
    res.status(200).json({ message: "Superhero", data: hero });
  }catch(error){
    console.log(error);
    res.status(500).json({ message: error.message });
  }
});

app.post("/superheroes", async (req, res) => {
  try{
    const { superheroname, name, powers, image } = req.body;
    const hero = await Hero.create({ superheroname, name, powers });
    res.status(201).json({ message: "Superhero created", data: hero });
  }catch(error){
    console.log(error);
    res.status(500).json({ message: error.message });
  }
});

app.put("/superheroes/:id", async (req, res) => {
  try{
    const { id } = req.params;
    const { superheroname, name, powers } = req.body;
    const hero = await Hero.findByIdAndUpdate(id, { superheroname, name, powers }, { new: true });
    res.status(200).json({ message: "Superhero updated", data: hero });
  }catch(error){
    console.log(error);
    res.status(500).json({ message: error.message });
  }
});

app.delete("/superheroes/:id", async (req, res) => {
  try{
    const { id } = req.params;
    const hero = await Hero.findByIdAndDelete(id);
    res.status(200).json({ message: "Superhero deleted", data: hero });
  }catch(error){
    console.log(error);
    res.status(500).json({ message: error.message });
  }
});

app.get("/", (req, res) => {
  res.json({ message: "Hello World" });
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
