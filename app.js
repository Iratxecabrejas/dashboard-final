const express = require("express");
const bodyParser = require("body-parser");
const app = express();

app.set('view engine', 'ejs');
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

// --- BASE DE DATOS ---
const listasTareas = new Map();
listasTareas.set("General", []); 
listasTareas.set("Work", []);    

// --- RUTA PRINCIPAL (Muestra TODO junto) ---
app.get("/", function(req, res) {
    // Recuperamos las dos listas
    const generalTasks = listasTareas.get("General");
    const workTasks = listasTareas.get("Work");

    // Renderizamos enviando AMBAS listas a la vez
    res.render("list", { 
        generalItems: generalTasks, 
        workItems: workTasks 
    });
});

// --- AÑADIR TAREA (Funciona para los dos formularios) ---
app.post("/", function(req, res) {
    const item = req.body.newItem;
    const listName = req.body.list; // El botón nos dirá a qué lista va

    if (listName === "Work") {
        const currentList = listasTareas.get("Work");
        currentList.push(item);
        listasTareas.set("Work", currentList);
    } else {
        const currentList = listasTareas.get("General");
        currentList.push(item);
        listasTareas.set("General", currentList);
    }
    // Redirigimos siempre al inicio porque ahí están las dos listas
    res.redirect("/");
});

// --- BORRAR TAREA ---
app.post("/delete", function(req, res) {
    const itemToDelete = req.body.checkbox;
    const listName = req.body.listName; // "General" o "Work"

    let currentList = listasTareas.get(listName);
    currentList = currentList.filter(item => item !== itemToDelete);
    listasTareas.set(listName, currentList);

    res.redirect("/");
});

// --- RUTA PREGUNTAS ---
app.get("/about", function(req, res) {
    res.render("about");
});

app.listen(process.env.PORT || 3000, function() {
  console.log("Servidor corriendo en puerto 3000");
});