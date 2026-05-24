# Comandos 

## 📁 Bases de datos
```js
show dbs                    // Ver todas las bases de datos
use nombreDB                // Entrar/crear una base de datos
db                          // Ver en qué base de datos estás
db.dropDatabase()           // Eliminar la base de datos actual
```

## 📂 Colecciones
```js
show collections                     // Ver colecciones de la BD actual
db.createCollection("nombre")        // Crear colección
db.nombreColeccion.drop()            // Eliminar colección
```

## ➕ Insertar documentos
```js
// Insertar uno
db.usuarios.insertOne({ nombre: "Ana", edad: 25 })

// Insertar varios
db.usuarios.insertMany([
  { nombre: "Luis", edad: 30 },
  { nombre: "Pedro", edad: 22 }
])
```

## 🔍 Consultar documentos
```js
// Todos los documentos
db.usuarios.find()

// Con formato legible
db.usuarios.find().pretty()

// Con filtro
db.usuarios.find({ nombre: "Ana" })

// Un solo resultado
db.usuarios.findOne({ edad: 25 })

// Filtros avanzados
db.usuarios.find({ edad: { $gt: 20 } })   // mayor que
db.usuarios.find({ edad: { $lt: 30 } })   // menor que
db.usuarios.find({ edad: { $gte: 25 } })  // mayor o igual
db.usuarios.find({ edad: { $lte: 30 } })  // menor o igual
db.usuarios.find({ edad: { $ne: 22 } })   // diferente de

// Mostrar solo ciertos campos (1 = mostrar, 0 = ocultar)
db.usuarios.find({}, { nombre: 1, _id: 0 })
```

## ✏️ Actualizar documentos
```js
// Actualizar uno
db.usuarios.updateOne(
  { nombre: "Ana" },
  { $set: { edad: 26 } }
)

// Actualizar varios
db.usuarios.updateMany(
  { edad: { $lt: 25 } },
  { $set: { categoria: "junior" } }
)
```

## ❌ Eliminar documentos
```js
db.usuarios.deleteOne({ nombre: "Pedro" })
db.usuarios.deleteMany({ edad: { $lt: 20 } })
```

## 🖥️ De agregado
| Función | Para qué sirve |
|:---:|:---|
| `$unwind` | Desarma un array y convierte cada elemento en un documento separado |
| `$match` | Filtra documentos, como un WHERE en SQL |
| `$group` | Agrupa documentos por un campo y aplica cálculos |
| `$sort` | Ordena los resultados de mayor a menor (`-1`) o menor a mayor (`1`) |
| `$limit` | Limita cuántos resultados muestra |
| `$lookup` | Une dos colecciones, como un JOIN en SQL |
| `$project` | Elige qué campos mostrar u ocultar en el resultado |
| `$sum` | Suma valores |
| `$avg` | Calcula el promedio |
| `$size` | Cuenta cuántos elementos tiene un array |
| `$cond` | Es un if/else — si se cumple algo devuelve un valor, si no devuelve otro |
| `$gte` | Mayor o igual que (`>=`) |
| `$gt` | Mayor que (`>`) |
| `$lt` | Menor que (`<`) |
| `$ne` | Diferente de (`!=`) |
| `$or` | Al menos una condición debe cumplirse |
| `$set` | Agrega o modifica un campo en un documento |
| `$exists` | Verifica si un campo existe o no en el documento |