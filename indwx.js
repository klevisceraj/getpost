// devo importare la libreria che ho installato
const express = require("express");
// devo inizialalizzare la libreria
const app = express();
// scelgo la porta sulla quale mettere il server in
const port = 3333;

// http://localhost:3333/users?nome=klevis&cognome=klevis
// http://localhost:3333/users/klevis/ceraj

app.get("/users",(req,res)=> {
   const nome = req.query; 
   const cognome = req.query

   //http://localhost:3333/users/klevis/ceraj
   app.get("/users/:nome/:cognome",(req,res)=> {
    const nome =req.params.nome;
    const cognome =req.params.nome;
    console.log (`nome=&{nome} -cognome= ${cognome});
    res.status(200).send("OK)
   }
   
   console.log(`nome = ${nome} - cognome =${cognome}`);
   res.status(200).send("OK");
   
});

// lancia il server e lo ,ette in ascolta sulla porta in ascolto 
app.listen(port, ()=> {
    console.log(`server in ascolto sulla porta  ${port}`);
});