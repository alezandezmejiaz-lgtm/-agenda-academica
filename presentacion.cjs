const pptxgen = require('pptxgenjs');
const pptx = new pptxgen(); pptx.layout = 'LAYOUT_WIDE'; pptx.author = 'Agenda académica'; pptx.subject = 'Actividad formativa #1';
const slides = [
  ['Agenda académica en la nube', 'Actividad formativa #1\nIonic · Angular · Capacitor · Firebase\nRepositorio: https://github.com/alezandezmejiaz-lgtm/-agenda-academica'],
  ['Problema y solución', 'Consultar tareas desde distintos dispositivos sin perder información.\nLa nube facilita acceso y sincronización; se requieren Authentication y Firestore.\nNoSQL: documentos por usuario, reglas de seguridad y caché local.'],
  ['Modelo de datos', 'users/{uid}/tasks/{id}\nowner: identificador del propietario\ntitle: título obligatorio\ncompleted: pendiente o completa\ndueDate: fecha límite AAAA-MM-DD'],
  ['Tres pantallas', 'Inicio: correo y contraseña.\nListado: tareas, estado, edición y eliminación con confirmación.\nFormulario: título y fecha límite.'],
  ['Seguridad y conectividad', 'Autenticación identifica al usuario; autorización controla acceso.\nReglas Firestore restringen lecturas y escrituras al propietario.\nCaché persistente y escrituras pendientes: sincronización al reconectar; validar en Android.'],
  ['Pruebas: estado real', 'El usuario informa autenticación y CRUD correctos con A y B.\nEn emulador: título vacío rechazado; escritura sin conexión conservada tras cierre y confirmada al reconectar.\nB no vio la tarea de A; lectura y creación directas en la ruta de A: HTTP 403.\nEl aviso de desconexión falló inicialmente y se corrigió.'],
  ['Reflexión', 'Conflictos en un mismo campo: última escritura recibida.\nEvitar listeners duplicados, recargas y escrituras por cada pulsación.\nResponsabilidades: seguridad, privacidad, cuotas y mantenimiento.\nAntes de publicar: pruebas de reglas, dispositivos y dependencias.'],
  ['Alcance y pendientes', 'La prueba directa verificó lectura y creación denegadas; no modificación ni eliminación ajenas.\nCRUD completo informado por el usuario, sin capturas propias.\nRepositorio: https://github.com/alezandezmejiaz-lgtm/-agenda-academica\nNo incluir credenciales secretas.']
];
for (const [title, body] of slides) { const s = pptx.addSlide(); s.background = {color:'F5F7FC'}; s.addText(title,{x:0.7,y:0.5,w:12,h:0.7,fontSize:28,bold:true,color:'273C9A'}); s.addText(body,{x:0.8,y:1.55,w:11.8,h:4.8,fontSize:21,color:'263247',breakLine:false, valign:'top'}); }
const evidence = pptx.addSlide(); evidence.background = {color:'F5F7FC'};
evidence.addText('Evidencias reales en emulador', {x:0.7,y:0.3,w:12,h:0.6,fontSize:26,bold:true,color:'273C9A'});
for (const [i, path, label] of [[0,'evidencias/titulo-vacio.png','Título vacío'],[1,'evidencias/tarea-modo-avion.png','Escritura pendiente'],[2,'evidencias/listado-cuenta-b.png','Listado de B']]) {
  evidence.addText(label, {x:0.8+i*4.15,y:1.0,w:3.5,h:0.4,fontSize:16,align:'center'});
  evidence.addImage({path,x:1.6+i*4.15,y:1.5,w:2.15,h:4.78});
}
pptx.writeFile({fileName:'Presentacion-Agenda-Academica.pptx'});
