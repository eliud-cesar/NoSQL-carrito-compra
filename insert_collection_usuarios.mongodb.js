// USE THE DATABASE
use('ArmazonBD');

// INSERTAR 10 USUARIOS 
db.usuarios.insertMany([
  {
    "_id": "USR-201",
    "nombre": "Sofía",
    "apellidos": "Ramírez Castillo",
    "edad": 23,
    "telefono": "555-234-6789",
    "email": "sofia.ramirez@gmail.com",
    "domicilio": {
      "calle": "Av. Juárez 45",
      "colonia": "Centro",
      "ciudad": "Chilpancingo",
      "estado": "Guerrero",
      "cp": "39000"
    },
    "ocupacion": "Comerciante",
    "isVendedor": true,
    "informacion_fiscal": {
        "RFC": "RACS010234AB9",
        "CURP": "RACS010234MGRMNFA2",
        "actividad_economica": "Persona física con actividades empresariales",
        "fecha_alta_sat": "2022-03-15"
    }
  },
  {
    "_id": "USR-202",
    "nombre": "Miguel",
    "apellidos": "Torres Vega",
    "edad": 35,
    "telefono": "741-987-3210",
    "email": "miguel.torres@hotmail.com",
    "domicilio": {
      "calle": "Calle Morelos 112",
      "colonia": "Lomas Verdes",
      "ciudad": "Ometepec",
      "estado": "Guerrero",
      "cp": "41700"
    },
    "ocupacion": "estudiante",
    "isVendedor": false
  },
  {
    "_id": "USR-203",
    "nombre": "Valentina",
    "apellidos": "Cruz Mendoza",
    "edad": 29,
    "telefono": "744-321-5678",
    "email": "vale.cruz@gmail.com",
    "domicilio": {
      "calle": "Blvd. de las Naciones 890",
      "colonia": "Magallanes",
      "ciudad": "Acapulco",
      "estado": "Guerrero",
      "cp": "39670"
    },
    "ocupacion": "diseñadora gráfica",
    "isVendedor": true,
    "informacion_fiscal": {
      "RFC": "CRMV940823KL2",
      "CURP": "CRMV940823MGRRZLA8",
      "actividad_economica": "Servicios profesionales independientes",
      "fecha_alta_sat": "2021-07-10"
    }
  },
  {
    "_id": "USR-204",
    "nombre": "Andrés",
    "apellidos": "Gutiérrez Flores",
    "edad": 42,
    "telefono": "747-654-0987",
    "email": "andres.gutierrez@outlook.com",
    "domicilio": {
      "calle": "Calle Hidalgo 33",
      "colonia": "El Paraíso",
      "ciudad": "Tlapa",
      "estado": "Guerrero",
      "cp": "41304"
    },
    "ocupacion": "ingeniero en sistemas",
    "isVendedor": false
  },
  {
    "_id": "USR-205",
    "nombre": "Camila",
    "apellidos": "Herrera Soto",
    "edad": 27,
    "telefono": "555-112-4567",
    "email": "camila.herrera@gmail.com",
    "domicilio": {
      "calle": "Av. Insurgentes 204",
      "colonia": "Roma Norte",
      "ciudad": "CDMX",
      "estado": "Ciudad de México",
      "cp": "06700"
    },
    "ocupacion": "doctora",
    "isVendedor": true,
    "informacion_fiscal": {
      "RFC": "HESC970315MN4",
      "CURP": "HESC970315MDFRRMA6",
      "actividad_economica": "Servicios de salud independientes",
      "fecha_alta_sat": "2023-01-20"
    }
  },
  {
    "_id": "USR-206",
    "nombre": "Ricardo",
    "apellidos": "Leal Montoya",
    "edad": 31,
    "telefono": "33-789-2345",
    "email": "ricardo.leal@yahoo.com",
    "domicilio": {
      "calle": "Calle López Cotilla 567",
      "colonia": "Americana",
      "ciudad": "Guadalajara",
      "estado": "Jalisco",
      "cp": "44160",
    },
    "ocupacion": "contador",
    "isVendedor": false
  },
  {
    "_id": "USR-207",
    "nombre": "Daniela",
    "apellidos": "Pineda Ríos",
    "edad": 24,
    "telefono": "81-456-7890",
    "email": "dani.pineda@gmail.com",
    "domicilio": {
      "calle": "Av. Constitución 1200",
      "colonia": "Obispado",
      "ciudad": "Monterrey",
      "estado": "Nuevo León",
      "cp": "64060"
    },
    "ocupacion": "estudiante",
    "isVendedor": true,
    "informacion_fiscal": {
      "RFC": "PIRD000528QR7",
      "CURP": "PIRD000528MNLNNA3",
      "actividad_economica": "Comercio al por menor por internet",
      "fecha_alta_sat": "2023-06-01"
    }
  },
  {
    "_id": "USR-208",
    "nombre": "Fernando",
    "apellidos": "Ávila Rojas",
    "edad": 38,
    "telefono": "222-345-6789",
    "email": "fer.avila@hotmail.com",
    "domicilio": {
      "calle": "Calle 5 de Mayo 78",
      "colonia": "Centro Histórico",
      "ciudad": "Puebla",
      "estado": "Puebla",
      "cp": "72000",
    },
    "ocupacion": "arquitecto",
    "isVendedor": false
  },
  {
    "_id": "USR-209",
    "nombre": "Mariana",
    "apellidos": "Salinas Peña",
    "edad": 33,
    "telefono": "999-678-1234",
    "email": "mariana.salinas@gmail.com",
    "domicilio": {
      "calle": "Calle 60 Norte 350",
      "colonia": "Centro",
      "ciudad": "Mérida",
      "estado": "Yucatán",
      "cp": "97000"
    },
    "ocupacion": "maestra",
    "isVendedor": true,
    "informacion_fiscal": {
      "RFC": "SAPM910712HY5",
      "CURP": "SAPM910712MYNLNA1",
      "actividad_economica": "Servicios educativos independientes",
      "fecha_alta_sat": "2020-09-05"
    }
  },
  {
    "_id": "USR-210",
    "nombre": "Héctor",
    "apellidos": "Vargas Jiménez",
    "edad": 45,
    "telefono": "614-890-2345",
    "email": "hector.vargas@outlook.com",
    "domicilio": {
      "calle": "Av. Tecnológico 890",
      "colonia": "Villa Universidad",
      "ciudad": "Chihuahua",
      "estado": "Chihuahua",
      "cp": "31100"
    },
    "ocupacion": "empresario",
    "isVendedor": false
  },
  {
    "_id": "USR-211",
    "nombre": "Lucía",
    "apellidos": "Campos Espinoza",
    "edad": 26,
    "telefono": "312-234-5678",
    "email": "lucia.campos@gmail.com",
    "domicilio": {
      "calle": "Av. Chapultepec 445",
      "colonia": "Juárez",
      "ciudad": "CDMX",
      "estado": "Ciudad de México",
      "cp": "06600"
    },
    "ocupacion": "fotógrafa",
    "isVendedor": true,
    "informacion_fiscal": {
      "RFC": "CAEL000918PZ3",
      "CURP": "CAEL000918MDFMPA7",
      "actividad_economica": "Servicios fotográficos independientes",
      "fecha_alta_sat": "2024-01-15"
    }
  },
  {
    "_id": "USR-212",
    "nombre": "Jorge",
    "apellidos": "Medina Contreras",
    "edad": 50,
    "telefono": "686-567-8901",
    "email": "jorge.medina@yahoo.com",
    "domicilio": {
      "calle": "Blvd. Benito Juárez 123",
      "colonia": "Nueva",
      "ciudad": "Mexicali",
      "estado": "Baja California",
      "cp": "21100"
    },
    "ocupacion": "veterinario",
    "isVendedor": false
  }
])