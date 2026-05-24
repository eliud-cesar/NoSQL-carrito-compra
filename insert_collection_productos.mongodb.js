// USE THE DATABASE
use("ArmazonBD");

// INSERTAR 10 PRODUCTOS
db.productos.insertMany([
  {
    "_id": "PROD-301",
    "nombre": "iPhone 15 Pro Max",
    "categoria": "Smartphones",
    "precio": 28999.00,
    "stock": 35,
    "calificacion": 4.9,
    "vendedor": {
      "vendedor_id": "USR-201",
      "nombre": "Sofía",
      "apellidos": "Ramírez Castillo"
    },
    "detalles": {
      "marca": "Apple",
      "modelo": "A3106",
      "almacenamiento": "256GB",
      "ram": "8GB",
      "pantalla": "6.7 pulgadas Super Retina XDR",
      "camara_principal": "48MP Triple cámara",
      "bateria": "4422 mAh",
      "sistema_operativo": "iOS 17",
      "color": "Titanio Negro",
      "garantia_meses": 12,
      "incluye": ["cable USB-C", "manual", "herramienta SIM"]
    }
  },
  {
    "_id": "PROD-302",
    "nombre": "Toyota Corolla 2023",
    "categoria": "Automóviles",
    "precio": 385000.00,
    "stock": 4,
    "calificacion": 4.7,
    "vendedor": {
      "vendedor_id": "USR-203",
      "nombre": "Valentina",
      "apellidos": "Cruz Mendoza"
    },
    "detalles": {
      "marca": "Toyota",
      "año": 2023,
      "tipo": "Sedán",
      "color": "Blanco Perla",
      "kilometraje": 0,
      "motor": "1.8L 4 cilindros",
      "transmision": "Automática CVT",
      "combustible": "Gasolina",
      "puertas": 4,
      "asientos": 5,
      "traccion": "Delantera",
      "equipamiento": ["Cámara trasera", "Apple CarPlay", "Android Auto", "Sensor de estacionamiento"],
      "numero_serie": "pendiente asignación",
      "garantia_km": 100000
    }
  },
  {
    "_id": "PROD-303",
    "nombre": "Café Arábica Importado Etiopía",
    "categoria": "Alimentos y Bebidas",
    "precio": 450.00,
    "stock": 120,
    "calificacion": 4.8,
    "vendedor": {
      "vendedor_id": "USR-205",
      "nombre": "Camila",
      "apellidos": "Herrera Soto"
    },
    "detalles": {
      "marca": "Ethiopian Highlands",
      "origen": "Yirgacheffe, Etiopía",
      "tipo_grano": "Arábica 100%",
      "proceso": "Lavado",
      "tueste": "Medio",
      "peso_gr": 500,
      "notas_cata": ["Jazmín", "Durazno", "Chocolate oscuro"],
      "cafeina": "Alta",
      "fecha_tueste": "2024-10-01",
      "fecha_vencimiento": "2025-04-01",
      "certificaciones": ["Orgánico", "Fair Trade"],
      "presentacion": "Bolsa con válvula desgasificadora"
    }
  },
  {
    "_id": "PROD-304",
    "nombre": "Laptop ASUS ROG Zephyrus G14",
    "categoria": "Laptops",
    "precio": 42000.00,
    "stock": 18,
    "calificacion": 4.8,
    "vendedor": {
      "vendedor_id": "USR-207",
      "nombre": "Daniela",
      "apellidos": "Pineda Ríos"
    },
    "detalles": {
      "marca": "ASUS",
      "modelo": "GA402XV",
      "procesador": "AMD Ryzen 9 7940HS",
      "ram": "32GB DDR5",
      "almacenamiento": "1TB SSD NVMe",
      "tarjeta_grafica": "NVIDIA RTX 4060 8GB",
      "pantalla": "14 pulgadas QHD+ 165Hz",
      "sistema_operativo": "Windows 11 Home",
      "bateria_hrs": 10,
      "peso_kg": 1.65,
      "color": "Eclipse Gray",
      "puertos": ["USB-A x2", "USB-C x2", "HDMI 2.1", "SD Card"],
      "garantia_meses": 12,
      "incluye": ["cargador 100W", "mochila ROG"]
    }
  },
  {
    "_id": "PROD-305",
    "nombre": "Sillón Reclinable Oxford",
    "categoria": "Muebles",
    "precio": 8500.00,
    "stock": 22,
    "calificacion": 4.5,
    "vendedor": {
      "vendedor_id": "USR-209",
      "nombre": "Mariana",
      "apellidos": "Salinas Peña"
    },
    "detalles": {
      "marca": "HomeComfort",
      "material": "Cuero genuino",
      "color": "Café oscuro",
      "medidas_cm": {
        "alto": 105,
        "ancho": 85,
        "profundidad": 90
      },
      "peso_kg": 45,
      "capacidad_kg": 150,
      "mecanismo": "Reclinable manual 160°",
      "caracteristicas": ["Reposapiés integrado", "Acolchado memory foam", "Costuras reforzadas"],
      "armado_requerido": true,
      "tiempo_armado_min": 20,
      "garantia_meses": 24
    }
  },
  {
    "_id": "PROD-306",
    "nombre": "Nike Air Max 270",
    "categoria": "Calzado",
    "precio": 2800.00,
    "stock": 60,
    "calificacion": 4.6,
    "vendedor": {
      "vendedor_id": "USR-211",
      "nombre": "Lucía",
      "apellidos": "Campos Espinoza"
    },
    "detalles": {
      "marca": "Nike",
      "modelo": "Air Max 270",
      "tallas_disponibles": [24, 24.5, 25, 25.5, 26, 26.5, 27, 27.5, 28],
      "color": "Negro con suela blanca",
      "genero": "Unisex",
      "material_exterior": "Malla transpirable y cuero sintético",
      "material_suela": "Goma con cámara de aire Max",
      "uso": "Casual / Lifestyle",
      "pais_fabricacion": "Vietnam",
      "incluye": ["caja original", "agujetas extra"]
    }
  },
  {
    "_id": "PROD-307",
    "nombre": "Guitarra Acústica Yamaha FG800",
    "categoria": "Instrumentos Musicales",
    "precio": 5200.00,
    "stock": 14,
    "calificacion": 4.7,
    "vendedor": {
      "vendedor_id": "USR-201",
      "nombre": "Sofía",
      "apellidos": "Ramírez Castillo"
    },
    "detalles": {
      "marca": "Yamaha",
      "modelo": "FG800",
      "tipo": "Acústica",
      "tapa": "Abeto sólido",
      "aros_y_fondo": "Nato",
      "diapason": "Palo de rosa",
      "numero_cuerdas": 6,
      "escala_mm": 634,
      "acabado": "Brillante natural",
      "nivel": "Principiante / Intermedio",
      "incluye": ["funda acolchada", "cuerdas de repuesto", "afinador de clip", "púas x5"]
    }
  },
  {
    "_id": "PROD-308",
    "nombre": "Suplemento Proteína Whey Gold Standard",
    "categoria": "Suplementos Deportivos",
    "precio": 1350.00,
    "stock": 85,
    "calificacion": 4.9,
    "vendedor": {
      "vendedor_id": "USR-203",
      "nombre": "Valentina",
      "apellidos": "Cruz Mendoza"
    },
    "detalles": {
      "marca": "Optimum Nutrition",
      "sabor": "Chocolate Doble",
      "peso_kg": 2.27,
      "porciones": 74,
      "proteina_por_porcion_gr": 24,
      "calorias_por_porcion": 120,
      "tipo_proteina": "Whey Concentrate + Isolate",
      "libre_de": ["Gluten", "Aspartame"],
      "certificaciones": ["Informed Sport", "NSF Certified"],
      "fecha_vencimiento": "2026-08-01",
      "modo_uso": "Mezclar 1 scoop con 180ml de agua o leche"
    }
  },
  {
    "_id": "PROD-309",
    "nombre": "Dron DJI Mini 4 Pro",
    "categoria": "Drones",
    "precio": 19500.00,
    "stock": 9,
    "calificacion": 4.9,
    "vendedor": {
      "vendedor_id": "USR-205",
      "nombre": "Camila",
      "apellidos": "Herrera Soto"
    },
    "detalles": {
      "marca": "DJI",
      "modelo": "Mini 4 Pro",
      "peso_gr": 249,
      "camara": "4K 60fps HDR",
      "estabilizador": "Gimbal 3 ejes",
      "tiempo_vuelo_min": 34,
      "alcance_km": 20,
      "velocidad_max_kmh": 57,
      "resistencia_viento": "Nivel 6",
      "sensores_obstaculos": ["Frontal", "Trasero", "Lateral", "Inferior"],
      "requiere_registro_sct": true,
      "incluye": ["control remoto RC2", "3 baterías", "bolsa de transporte", "ND filters set"]
    }
  },
  {
    "_id": "PROD-310",
    "nombre": "Reloj Casio G-Shock GW-B5600",
    "categoria": "Relojes",
    "precio": 4200.00,
    "stock": 40,
    "calificacion": 4.7,
    "vendedor": {
      "vendedor_id": "USR-207",
      "nombre": "Daniela",
      "apellidos": "Pineda Ríos"
    },
    "detalles": {
      "marca": "Casio",
      "modelo": "GW-B5600",
      "tipo": "Digital",
      "material_caja": "Resina reforzada",
      "material_correa": "Resina",
      "color": "Negro mate",
      "resistencia_agua_bar": 20,
      "resistencia_golpes": true,
      "funciones": ["Bluetooth", "Solar", "Hora atómica", "Cronómetro", "Alarma x5", "Luz LED"],
      "autonomia_bateria": "Ilimitada (solar)",
      "diametro_mm": 48.9,
      "garantia_meses": 24,
      "incluye": ["caja original", "manual en español"]
    }
  },
  {
    "_id": "PROD-311",
    "nombre": "Kit de Pintura al Óleo Rembrandt",
    "categoria": "Arte y Manualidades",
    "precio": 1800.00,
    "stock": 30,
    "calificacion": 4.6,
    "vendedor": {
      "vendedor_id": "USR-209",
      "nombre": "Mariana",
      "apellidos": "Salinas Peña"
    },
    "detalles": {
      "marca": "Rembrandt",
      "piezas_totales": 48,
      "contenido": {
        "tubos_oleo": 24,
        "pinceles": 12,
        "lienzos": 5,
        "paleta_madera": 1,
        "aceite_linaza_ml": 100,
        "aguarras_ml": 100,
        "espátulas": 4,
        "caballete_de_mesa": 1
      },
      "colores_incluidos": ["Blanco titanio", "Negro marfil", "Rojo cadmio", "Azul ultramar", "Amarillo ocre", "Verde viridian"],
      "nivel": "Intermedio / Profesional",
      "pais_fabricacion": "Países Bajos"
    }
  },
  {
    "_id": "PROD-312",
    "nombre": "Cafetera Espresso De'Longhi Magnifica",
    "categoria": "Electrodomésticos",
    "precio": 12500.00,
    "stock": 17,
    "calificacion": 4.8,
    "vendedor": {
      "vendedor_id": "USR-211",
      "nombre": "Lucía",
      "apellidos": "Campos Espinoza"
    },
    "detalles": {
      "marca": "De'Longhi",
      "modelo": "ECAM22.110.B",
      "tipo": "Superautomática",
      "presion_bar": 15,
      "capacidad_deposito_agua_L": 1.8,
      "capacidad_deposito_cafe_gr": 250,
      "molinillo_integrado": true,
      "tipo_molinillo": "Cónico de acero",
      "bebidas": ["Espresso", "Americano", "Cappuccino", "Latte", "Macchiato"],
      "pantalla": "LCD táctil",
      "color": "Negro",
      "voltaje": "127V",
      "potencia_W": 1450,
      "garantia_meses": 24,
      "incluye": ["descalcificador", "taza medidora", "manual en español"]
    }
  }
])