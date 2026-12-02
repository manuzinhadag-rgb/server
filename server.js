const express = require ("express")
const app =express()

//endereço
const PORT= 3000
//conectar frontend com backend
app.use(express.static("public"))

app.get("/numero",(req,res)=>{
   const numero= Math.floor(Math.random()* 75)+ 1
   res.json({
    numero:numero
   })
})
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});


