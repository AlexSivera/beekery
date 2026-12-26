/* Datos del negocio — editar aquí horarios, teléfono y agenda.
   main.js los usa para el estado "Abierto ahora", el día de hoy
   en la agenda y el mensaje de WhatsApp de encargos. */
(function () {
  "use strict";
  window.__BRAND__ = {
    name: "Beekery",
    phone: "+34722348941",
    phoneLabel: "722 34 89 41",
    whatsapp: "34722348941",
    address: "Av. de Gandia, 25 · 03700 Dénia, Alicante",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Beekery+Obrador+Av.+de+Gandia+25+D%C3%A9nia",

    // Horario por día de la semana (0 = domingo … 6 = sábado). null = cerrado.
    // Horas en formato decimal: 8 = 8:00, 19.5 = 19:30.
    hours: {
      0: [9, 14],
      1: null,
      2: [8, 19],
      3: [8, 19],
      4: [8, 19],
      5: [8, 19],
      6: [9, 14]
    },

    // Horario de cada obrador (mismo formato que hours)
    sedes: {
      gandia: { 0: [9, 14], 1: null, 2: [8, 19], 3: [8, 19], 4: [8, 19], 5: [8, 19], 6: [9, 14] },
      madrigueres: { 0: [9, 14], 1: null, 2: [8, 16], 3: [8, 16], 4: [8, 16], 5: [8, 16], 6: [9, 14] }
    },

    // Días con horario especial en los dos obradores. null = cerrado.
    // Fuente: su Instagram, 23/12/2026. Lo pasado se puede borrar.
    especiales: {
      "2026-12-31": [8, 14],
      "2027-01-01": null, "2027-01-02": null,
      "2027-01-04": [8, 14], "2027-01-05": [8, 14], "2027-01-06": [8, 14],
      "2027-01-07": null, "2027-01-08": null, "2027-01-09": null, "2027-01-10": null,
      "2027-01-11": null, "2027-01-12": null, "2027-01-13": null, "2027-01-14": null,
      "2027-01-15": null, "2027-01-16": null, "2027-01-17": null
    },
    // Se enseña encima de los horarios hasta ese día (incluido)
    aviso: {
      hasta: "2027-01-17",
      texto: "Estas fiestas: el 31 de diciembre y del 4 al 6 de enero abrimos de 8:00 a 14:00. Cerramos el 1 y el 2 de enero, y del 7 al 17 por descanso."
    },

    // Panes que salen del horno cada día (mismo índice que hours)
    agenda: {
      2: ["Multicereales", "Blat de la Marina", "Pan inglés integral"],
      3: ["Espelta integral", "Centeno", "Chapata"],
      4: ["Multicereales", "Blat de la Marina con espelta", "Trigo sarraceno"],
      5: ["Espelta", "Brioche en molde", "Blat de la Marina", "Chapata"],
      6: ["Espelta integral", "Multicereal", "Blat de la Marina", "Creación Beekery"],
      0: ["Espelta", "Blat de la Marina", "Gran trenza de brioche rellena", "Chapata"]
    },

    dayNames: ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"]
  };
})();
