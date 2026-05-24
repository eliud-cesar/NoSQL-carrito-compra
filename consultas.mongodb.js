
// USE THE DB
use('ArmazonBD')

// SE CONSULTA QUE USUARIO VENDEDOR HA TENIDO MAS VENTAS
// SOLO SE TOMA EN CUENTA LOS CARRITOS QUE YA HAYAN SIDO COMPLETADOS
db.carritos.aggregate([
  { $unwind: "$productos" },
  { $match: { "estado": "completado" } },
  { $group: {
      _id: "$productos.vendedor_id",
      total_generado: { $sum: "$productos.subtotal" },
      total_productos_vendidos: { $sum: "$productos.cantidad" }
  }},
  { $sort: { total_generado: -1 } }
])


// OBTENER EL PRODUCTO CON MAS DEMANDA
// OJO: NO ES EL QUE MAS DINERO DEJA SINO EL QUE PIDEN MAS
db.carritos.aggregate([
  { $unwind: "$productos" },
  { $group: {
      _id: {
        producto_id: "$productos.producto_id",
        nombre: "$productos.nombre"
      },
      veces_comprado: { $sum: 1 },
      unidades_vendidas: { $sum: "$productos.cantidad" },
      ingreso_total: { $sum: "$productos.subtotal" }
  }},
  { $sort: { unidades_vendidas: -1 } },
  { $limit: 5 }
])


// SABER QUIENES HAN GASTADO MAS, PERSONAS MAYORES DE 30 AÑOS vs MENORES DE 30 AÑOS
db.carritos.aggregate([
  { $lookup: {
      from: "usuarios",
      localField: "comprador.usuario_id",
      foreignField: "_id",
      as: "info_usuario"
  }},
  { $unwind: "$info_usuario" },
  { $group: {
      _id: {
        rango_edad: {
          $cond: [{ $gte: ["$info_usuario.edad", 30] }, "30 años o más", "Menores de 30"]
        }
      },
      gasto_total: { $sum: "$resumen.total_final" },
      numero_compras: { $sum: 1 },
      gasto_promedio: { $avg: "$resumen.total_final" }
  }},
  { $sort: { gasto_total: -1 } }
])


// CONSULTA PARA SABER POR CUAL METODO DE PAGO HACEN MAS COMPRAS
// OJO: SOLO A LAS CARRITOS COMPLETADOS
db.carritos.aggregate([
  { $match: { "estado": "completado" } },
  { $group: {
      _id: "$metodo_pago",
      ticket_promedio: { $avg: "$resumen.total_final" },
      total_transacciones: { $sum: 1 },
      ingreso_total: { $sum: "$resumen.total_final" }
  }},
  { $sort: { ticket_promedio: -1 } }
])


// SABER QUE CATEGORIA DE PRODUCTO VENDE MAS, PARA INVERTIR MAS EN SU STOCK
db.carritos.aggregate([
  { $unwind: "$productos" },
  { $lookup: {
      from: "productos",
      localField: "productos.producto_id",
      foreignField: "_id",
      as: "detalle_producto"
  }},
  { $unwind: "$detalle_producto" },
  { $group: {
      _id: "$detalle_producto.categoria",
      ingreso_total: { $sum: "$productos.subtotal" },
      unidades_vendidas: { $sum: "$productos.cantidad" },
      precio_promedio: { $avg: "$productos.precio_unitario" }
  }},
  { $sort: { ingreso_total: -1 } }
])