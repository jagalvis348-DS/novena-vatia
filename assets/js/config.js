/* config.js — ajustes que se pueden cambiar sin tocar el resto. */
window.NOVENA_CONFIG = {
  // Respuesta de todos en cada estrofa de los gozos. null = usa el verso de cierre que trae el Word.
  // Si se quiere el estribillo tradicional, escribirlo aqui entre comillas.
  respuestaGozos: null,
  // true = muestra bajo el titulo quien lee cada parte (nombres del Word).
  mostrarLectores: false,
  // Diapositiva final de felicitacion (no viene del Word: es el saludo de las areas). null = no se muestra.
  despedida: {
    lineas: ['Gracias por caminar juntos este año.', 'Que la paz de esta Navidad se quede en sus hogares.'],
    firma: 'Desde TI y CGM les deseamos',
    deseo: '¡Feliz Navidad y próspero',
    anio: '2027',
  },
};
