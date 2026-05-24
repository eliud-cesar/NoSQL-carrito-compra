// USE THE DB
use("ArmazonBD")

// INSERTAR 10 CARRITOS
db.carritos.insertMany([
  {
    "_id": "CART-301",
    "estado": "completado",
    "fecha_creacion": "2024-11-01T09:30:00Z",
    "metodo_pago": "Tarjeta de crédito",
    "comprador": {
      "usuario_id": "USR-202",
      "nombre": "Miguel",
      "apellidos": "Torres Vega"
    },
    "productos": [
      {
        "producto_id": "PROD-301",
        "nombre": "iPhone 15 Pro Max",
        "precio_unitario": 28999.00,
        "descuento": {
          "tiene_descuento": true,
          "porcentaje": 10,
          "precio_con_descuento": 26099.10
        },
        "cantidad": 1,
        "subtotal": 26099.10,
        "vendedor_id": 'USR-201'
      },
      {
        "producto_id": "PROD-310",
        "nombre": "Reloj Casio G-Shock GW-B5600",
        "precio_unitario": 4200.00,
        "descuento": {
          "tiene_descuento": false
        },
        "cantidad": 1,
        "subtotal": 4200.00,
        "vendedor_id": "USR-207"
      }
    ],
    "envio": {
      "direccion": "Calle Morelos 112, Lomas Verdes, Ometepec, Guerrero",
      "cp": "41700",
      "costo_envio": 0.00,
      "envio_gratis": true,
      "tiempo_entrega_dias": 3
    },
    "resumen": {
      "subtotal": 33199.00,
      "descuento_total": 2899.90,
      "costo_envio": 0.00,
      "total_final": 30299.10
    }
  },
  {
    "_id": "CART-302",
    "estado": "activo",
    "fecha_creacion": "2024-11-05T14:15:00Z",
    "metodo_pago": "Transferencia bancaria",
    "comprador": {
      "usuario_id": "USR-204",
      "nombre": "Andrés",
      "apellidos": "Gutiérrez Flores"
    },
    "productos": [
      {
        "producto_id": "PROD-302",
        "nombre": "Toyota Corolla 2023",
        "precio_unitario": 385000.00,
        "descuento": {
          "tiene_descuento": true,
          "porcentaje": 5,
          "precio_con_descuento": 365750.00
        },
        "cantidad": 1,
        "subtotal": 365750.00,
        "vendedor_id": "USR-203"
      }
    ],
    "envio": {
      "direccion": "Calle Hidalgo 33, El Paraíso, Tlapa, Guerrero",
      "cp": "41304",
      "costo_envio": 2500.00,
      "envio_gratis": false,
      "tiempo_entrega_dias": 15
    },
    "resumen": {
      "subtotal": 385000.00,
      "descuento_total": 19250.00,
      "costo_envio": 2500.00,
      "total_final": 368250.00
    }
  },
  {
    "_id": "CART-303",
    "estado": "activo",
    "fecha_creacion": "2024-11-08T10:00:00Z",
    "metodo_pago": "Tarjeta de débito",
    "comprador": {
      "usuario_id": "USR-201",
      "nombre": "Sofía",
      "apellidos": "Ramírez Castillo"
    },
    "productos": [
      {
        "producto_id": "PROD-304",
        "nombre": "Laptop ASUS ROG Zephyrus G14",
        "precio_unitario": 42000.00,
        "descuento": {
          "tiene_descuento": false
        },
        "cantidad": 1,
        "subtotal": 42000.00,
        "vendedor_id": "USR-207"
      },
      {
        "producto_id": "PROD-308",
        "nombre": "Suplemento Proteína Whey Gold Standard",
        "precio_unitario": 1350.00,
        "descuento": {
          "tiene_descuento": true,
          "porcentaje": 15,
          "precio_con_descuento": 1147.50
        },
        "cantidad": 3,
        "subtotal": 3442.50,
        "vendedor_id": "USR-203"
      },
      {
        "producto_id": "PROD-306",
        "nombre": "Nike Air Max 270",
        "precio_unitario": 2800.00,
        "descuento": {
          "tiene_descuento": false
        },
        "cantidad": 1,
        "subtotal": 2800.00,
        "vendedor_id": "USR-211"
      }
    ],
    "envio": {
      "direccion": "Av. Juárez 45, Centro, Chilpancingo, Guerrero",
      "cp": "39000",
      "costo_envio": 0.00,
      "envio_gratis": true,
      "tiempo_entrega_dias": 5
    },
    "resumen": {
      "subtotal": 47500.00,
      "descuento_total": 607.50,
      "costo_envio": 0.00,
      "total_final": 48242.50
    }
  },
  {
    "_id": "CART-304",
    "estado": "abandonado",
    "fecha_creacion": "2024-11-10T16:45:00Z",
    "metodo_pago": "Pendiente",
    "comprador": {
      "usuario_id": "USR-206",
      "nombre": "Ricardo",
      "apellidos": "Leal Montoya"
    },
    "productos": [
      {
        "producto_id": "PROD-309",
        "nombre": "Dron DJI Mini 4 Pro",
        "precio_unitario": 19500.00,
        "descuento": {
          "tiene_descuento": true,
          "porcentaje": 8,
          "precio_con_descuento": 17940.00
        },
        "cantidad": 1,
        "subtotal": 17940.00,
        "vendedor_id": "USR-205"
      },
      {
        "producto_id": "PROD-303",
        "nombre": "Café Arábica Importado Etiopía",
        "precio_unitario": 450.00,
        "descuento": {
          "tiene_descuento": false
        },
        "cantidad": 2,
        "subtotal": 900.00,
        "vendedor_id": "USR-205"
      }
    ],
    "envio": {
      "direccion": "Calle López Cotilla 567, Americana, Guadalajara, Jalisco",
      "cp": "44160",
      "costo_envio": 150.00,
      "envio_gratis": false,
      "tiempo_entrega_dias": 7
    },
    "resumen": {
      "subtotal": 20400.00,
      "descuento_total": 1560.00,
      "costo_envio": 150.00,
      "total_final": 18990.00
    }
  },
  {
    "_id": "CART-305",
    "estado": "completado",
    "fecha_creacion": "2024-11-14T11:20:00Z",
    "metodo_pago": "PayPal",
    "comprador": {
      "usuario_id": "USR-210",
      "nombre": "Héctor",
      "apellidos": "Vargas Jiménez"
    },
    "productos": [
      {
        "producto_id": "PROD-305",
        "nombre": "Sillón Reclinable Oxford",
        "precio_unitario": 8500.00,
        "descuento": {
          "tiene_descuento": true,
          "porcentaje": 12,
          "precio_con_descuento": 7480.00
        },
        "cantidad": 2,
        "subtotal": 14960.00,
        "vendedor_id": "USR-209"
      },
      {
        "producto_id": "PROD-311",
        "nombre": "Kit de Pintura al Óleo Rembrandt",
        "precio_unitario": 1800.00,
        "descuento": {
          "tiene_descuento": false
        },
        "cantidad": 1,
        "subtotal": 1800.00,
        "vendedor_id": "USR-209"
      },
      {
        "producto_id": "PROD-312",
        "nombre": "Cafetera Espresso De'Longhi Magnifica",
        "precio_unitario": 12500.00,
        "descuento": {
          "tiene_descuento": true,
          "porcentaje": 7,
          "precio_con_descuento": 11625.00
        },
        "cantidad": 1,
        "subtotal": 11625.00,
        "vendedor_id": "USR-211"
      }
    ],
    "envio": {
      "direccion": "Av. Tecnológico 890, Villa Universidad, Chihuahua",
      "cp": "31100",
      "costo_envio": 0.00,
      "envio_gratis": true,
      "tiempo_entrega_dias": 4
    },
    "resumen": {
      "subtotal": 31300.00,
      "descuento_total": 2915.00,
      "costo_envio": 0.00,
      "total_final": 28385.00
    }
  },
  {
    "_id": "CART-306",
    "estado": "activo",
    "fecha_creacion": "2024-11-18T08:50:00Z",
    "metodo_pago": "Tarjeta de crédito",
    "comprador": {
      "usuario_id": "USR-208",
      "nombre": "Fernando",
      "apellidos": "Ávila Rojas"
    },
    "productos": [
      {
        "producto_id": "PROD-307",
        "nombre": "Guitarra Acústica Yamaha FG800",
        "precio_unitario": 5200.00,
        "descuento": {
          "tiene_descuento": false
        },
        "cantidad": 1,
        "subtotal": 5200.00,
        "vendedor_id": "USR-201"
      },
      {
        "producto_id": "PROD-303",
        "nombre": "Café Arábica Importado Etiopía",
        "precio_unitario": 450.00,
        "descuento": {
          "tiene_descuento": true,
          "porcentaje": 20,
          "precio_con_descuento": 360.00
        },
        "cantidad": 4,
        "subtotal": 1440.00,
        "vendedor_id": "USR-205"
      }
    ],
    "envio": {
      "direccion": "Calle 5 de Mayo 78, Centro Histórico, Puebla",
      "cp": "72000",
      "costo_envio": 99.00,
      "envio_gratis": false,
      "tiempo_entrega_dias": 3
    },
    "resumen": {
      "subtotal": 7000.00,
      "descuento_total": 360.00,
      "costo_envio": 99.00,
      "total_final": 6739.00
    }
  }
])