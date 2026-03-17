const express = require("express");
const path = require("path");
const axios = require("axios");
const mongoose = require("mongoose");

const app = express();
const PORT = 80;

/* ======================
   Connexion MongoDB
====================== */

mongoose.connect("mongodb://mongo:27017/musicDB")
.then(()=>console.log("MongoDB connecté"))
.catch(err=>console.log(err));

/* ======================
   Schema Song
====================== */

const songSchema = new mongoose.Schema({
  title: String,
  artist: String,
  image: String,
  url: String,
  preview: String,
  rank: Number,
  createdAt:{
    type:Date,
    default:Date.now
  }
});

const Song = mongoose.model("Song", songSchema);

/* ======================
   API iTunes → Save MongoDB
====================== */

app.get("/api/topsongs", async (req, res) => {

  try {

    const response = await axios.get(
      "https://itunes.apple.com/us/rss/topsongs/limit=10/xml",
      { headers: { "User-Agent": "Mozilla/5.0" } }
    );

    const xml = response.data;

    // Supprimer anciennes données
    await Song.deleteMany({});

    // Parser XML
    const entries = xml.match(/<entry>[\s\S]*?<\/entry>/g);

    if(entries){

      for(let i=0;i<entries.length;i++){

        const entry = entries[i];

        const title = entry.match(/<im:name>(.*?)<\/im:name>/)?.[1] || "";
        const artist = entry.match(/<im:artist.*?>(.*?)<\/im:artist>/)?.[1] || "";
        const image = entry.match(/<im:image.*?>(.*?)<\/im:image>/)?.[1] || "";

        const song = new Song({
          title,
          artist,
          image,
          rank:i+1
        });

        await song.save();

      }

    }

    res.set("Content-Type","application/xml");
    res.send(xml);

  }

  catch(error){

    console.log(error);
    res.status(500).send("Erreur récupération iTunes");

  }

});

/* ======================
   API → Songs MongoDB
====================== */

app.get("/api/songs", async (req,res)=>{

  try{

    const songs = await Song.find().sort({rank:1});
    res.json(songs);

  }

  catch(e){

    res.status(500).send("Erreur MongoDB");

  }

});

/* ======================
   Frontend
====================== */

app.use((req,res)=>{
  res.sendFile(path.join(__dirname,"index.html"));
});

/* ======================
   Server start
====================== */

app.listen(PORT,()=>{
  console.log(`Server running http://localhost:${PORT}`);
});