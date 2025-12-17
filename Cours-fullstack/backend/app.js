const express = require("express");
const mongoose = require("mongoose");
const app = express();
const stuffRoutes = require("./routes/stuff.route");
const userRoutes = require("./routes/user.route");
const path = require("path");

require("dotenv").config();

const DB_USER = process.env.DB_USER;
const DB_PASS = process.env.DB_PASS;
const DB_NAME = process.env.DB_NAME;

const uri = `mongodb+srv://${encodeURIComponent(DB_USER)}:${encodeURIComponent(DB_PASS)}@cluster0.8g80s6a.mongodb.net/${DB_NAME}?retryWrites=true&w=majority`;

mongoose
  .connect(uri)
  .then(() => console.log("Connexion à MongoDB réussie !"))
  .catch((error) => console.error("Connexion à MongoDB échouée !", error));

// app.use((req,res,next)=> {
//   console.log('la première exécutuion du middleware');
//   next();
// })

// app.use((req,res,next)=> {
//   res.status(201);
//   next();
// })

// app.use((req, res, next)=>{
//   console.log('La requete est bien recu ')
//   next();
// })
// app.use((req,res)=>{
//   res.json(
//     {
//       message: "Le serveur est bien lancé!"
//     }
//   );
// })
app.use(express.json());
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader(
    "Access-Control-Allow-Headers",
    "Origin, X-Requested-With, Content, Accept, Content-Type, Authorization",
  );
  res.setHeader(
    "Access-Control-Allow-Methods",
    "GET, POST, PUT, DELETE, PATCH, OPTIONS",
  );
  next();
});
app.use("/api/stuff", stuffRoutes);
app.use("/api/auth", userRoutes);
app.use('/images', express.static(path.join(__dirname, 'images')));

module.exports = app;
