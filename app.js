const express = require('express');
const methodOverride = require('method-override');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 8080;

const rutaJSON = path.join(__dirname, 'data/tareas.json');

app.set('view engine', 'ejs');

app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));
app.use(express.static(path.join(__dirname, 'public')));

function leerTareas() {
    const datos = fs.readFileSync(rutaJSON, 'utf-8');
    return JSON.parse(datos);
}

function guardarTares(tareas) {
    fs.writeFileSync(rutaJSON, JSON.stringify(tareas, null, 2));
}

app.get('/', (req, res) => res.redirect('/tareas'));

app.get('/tareas', (req, res) => {
    const tareas = leerTareas();
    res.render('index', { tareas });
});


app.post('/tareas', (req, res) => {
    const tareas = leerTareas();
    const nuevaTarea = { nombre: req.body.nombre, completada: false};
    tareas.push(nuevaTarea);
    guardarTares(tareas);
    res.redirect('/tareas');
})

app.post('/tareas/:indice/completar', (req, res) => {
    const tareas = leerTareas();
    const indice = parseInt(req.params.indice);
    tareas[indice].completada = !tareas[indice].completada;
    guardarTares(tareas);
    res.redirect('/tareas');
})

app.delete('/tareas/:indice', (req, res) => {
    const tareas = leerTareas();
    const indice = parseInt(req.params.indice);
    tareas.splice(indice, 1);
    guardarTares(tareas);
    res.redirect('/tareas');
})

app.listen(PORT, () => {
    console.log(`Servidor funcionando en http://localhost:${PORT}`);
});