// Generador editable de la presentación. Uso: node presentacion.cjs [archivo-salida.pptx]
const pptxgen = require('pptxgenjs');
const path = require('path');
const pptx = new pptxgen();
pptx.layout = 'LAYOUT_WIDE';
pptx.author = 'Luis Alexander Delgado Mejía';
pptx.subject = 'Actividad formativa #1: Agenda académica en la nube';
pptx.title = 'Agenda Académica en la Nube';
pptx.lang = 'es-EC';
pptx.theme = { headFontFace: 'Aptos Display', bodyFontFace: 'Aptos', lang: 'es-EC' };
const C = { navy:'142753', blue:'405AD8', dark:'192E58', text:'273754', muted:'586A85', light:'F3F6FC', white:'FFFFFF', line:'DCE4F2', teal:'087E8B', pale:'E7F7F6', gold:'F3B94F', paleGold:'FFF3DA', red:'A13746', paleRed:'FBECEF' };
const W = 13.333333, H = 7.5, repo = 'https://github.com/alezandezmejiaz-lgtm/-agenda-academica';
const S = pptx.ShapeType;
const img = name => path.join(__dirname, 'evidencias', name);
const text = (s,t,x,y,w,h,o={}) => s.addText(t,{x,y,w,h,fontFace:'Aptos',fontSize:17,color:C.text,margin:0,breakLine:false,fit:'shrink',...o});
const box = (s,x,y,w,h,fill=C.white,line=C.line,r=0.14) => s.addShape(S.roundRect,{x,y,w,h,rectRadius:r,line:{color:line,width:0.8},fill:{color:fill},radius:r});
const line = (s,x1,y1,x2,y2,color=C.line,width=1.2) => s.addShape(S.line,{x:x1,y:y1,w:x2-x1,h:y2-y1,line:{color,width}});
const foot = (s,n,label='AGENDA ACADÉMICA EN LA NUBE') => { line(s,0.55,7.12,12.78,7.12); text(s,label,0.58,7.19,9,0.18,{fontSize:8.5,color:C.muted,charSpacing:1}); text(s,String(n).padStart(2,'0'),12.25,7.17,0.47,0.2,{fontSize:9,color:C.muted,align:'right'}); };
const header = (s,n,kicker,title,sub='') => { s.background={color:C.light}; text(s,kicker.toUpperCase(),0.62,0.34,11.7,0.24,{fontSize:10,bold:true,color:C.blue,charSpacing:1.2}); text(s,title,0.62,0.72,12.1,0.48,{fontFace:'Aptos Display',fontSize:28,bold:true,color:C.navy}); if(sub) text(s,sub,0.64,1.32,12,0.4,{fontSize:14,color:C.muted}); foot(s,n); };
const badge = (s,t,x,y,w,fill=C.pale,color=C.teal) => { box(s,x,y,w,0.34,fill,fill); text(s,t,x+0.1,y+0.06,w-0.2,0.21,{fontSize:10.5,bold:true,color,align:'center'}); };
const card = (s,x,y,w,h,title,body,accent=C.blue) => { box(s,x,y,w,h); s.addShape(S.rect,{x:x+0.2,y:y+0.24,w:0.06,h:0.42,line:{color:accent,transparency:100},fill:{color:accent}}); text(s,title,x+0.38,y+0.22,w-0.62,0.42,{fontSize:18,bold:true,color:C.navy}); text(s,body,x+0.24,y+0.83,w-0.48,h-1.02,{fontSize:14.5,color:C.text,valign:'top',breakLine:false}); };
const screen = (s,file,x,y,w,h,caption,detail) => { box(s,x,y,w,h,C.white,C.line); const imageH=h-1.05, imageW=Math.min(w-0.25,imageH/1.4), actualH=imageW*1.4; s.addImage({path:img(path.join('recortes',file)),x:x+(w-imageW)/2,y:y+0.14,w:imageW,h:actualH}); text(s,caption,x+0.1,y+h-0.72,w-0.2,0.26,{fontSize:12,bold:true,color:C.navy,align:'center'}); text(s,detail,x+0.1,y+h-0.43,w-0.2,0.28,{fontSize:9.7,color:C.muted,align:'center'}); };
const note = (s,content) => s.addNotes(content);
const slide = () => pptx.addSlide();

// 01 · Portada
{
 const s=slide(); s.background={color:C.navy}; s.addShape(S.rect,{x:0,y:0,w:0.18,h:H,line:{color:C.blue},fill:{color:C.blue}});
 text(s,'ESPAM MFL  ·  ACTIVIDAD FORMATIVA #1',0.8,0.68,11.4,0.28,{fontSize:12,color:'AEBFFF',bold:true,charSpacing:1.1});
 text(s,'Agenda Académica\nen la Nube',0.8,1.55,8.1,1.55,{fontFace:'Aptos Display',fontSize:43,color:C.white,bold:true,breakLine:false});
 text(s,'Una agenda móvil con autenticación, datos privados y continuidad sin conexión.',0.84,3.35,7.1,0.75,{fontSize:19,color:'DCE6FF'});
 line(s,0.84,4.55,7.6,4.55,'596FA8');
 text(s,'Luis Alexander Delgado Mejía',0.84,4.83,6.8,0.36,{fontSize:19,bold:true,color:C.white});
 text(s,'Entrega: 21 de diciembre de 2026',0.84,5.28,6.6,0.3,{fontSize:15,color:'DCE6FF'});
 box(s,9.25,1.52,2.72,4.35,'213D78','6885D5'); text(s,'AGENDA',9.65,1.93,1.9,0.3,{fontSize:15,bold:true,color:'DCE6FF',align:'center'});
 for(let i=0;i<3;i++){ s.addShape(S.rect,{x:9.67,y:2.64+i*0.75,w:0.28,h:0.28,line:{color:'A8B9EE',width:1.2},fill:{color:'213D78'}}); line(s,10.15,2.78+i*0.75,11.55,2.78+i*0.75,'A8B9EE',2); }
 text(s,'Android  ·  Firebase',9.5,5.35,2.2,0.25,{fontSize:12,color:'DCE6FF',align:'center'});
 note(s,'Presentar el proyecto y el objetivo: administrar tareas académicas privadas desde un dispositivo móvil.');
}
// 02 · Problemática
{
 const s=slide();header(s,2,'Contexto','El problema que resolvemos','Los estudiantes necesitan continuidad y privacidad al consultar sus actividades.');
 card(s,0.65,2.02,3.78,2.55,'Información dispersa','Las tareas anotadas en un solo equipo pueden perderse o quedar inaccesibles al cambiar de dispositivo.');
 card(s,4.78,2.02,3.78,2.55,'Conectividad variable','La falta temporal de Internet no debería cerrar la aplicación ni impedir registrar una actividad.',C.teal);
 card(s,8.9,2.02,3.78,2.55,'Privacidad necesaria','Cada estudiante debe consultar únicamente sus propias tareas, con permisos aplicados en el servidor.',C.gold);
 box(s,0.65,5.05,12.03,1.24,'E8EEFF','E8EEFF'); text(s,'Reto',0.95,5.36,1.05,0.3,{fontSize:16,bold:true,color:C.blue}); text(s,'Acceso entre dispositivos + trabajo sin conexión + datos aislados por usuario.',2.15,5.31,10.05,0.46,{fontSize:19,bold:true,color:C.navy});
}
// 03 · Objetivo
{
 const s=slide();header(s,3,'Propuesta','Objetivo y solución','Una aplicación móvil que conecta identidad, tareas y sincronización.');
 box(s,0.65,2.03,7.1,3.75); text(s,'OBJETIVO',0.98,2.35,2.5,0.25,{fontSize:11,bold:true,color:C.blue,charSpacing:1}); text(s,'Gestionar tareas académicas en la nube mediante CRUD, autenticación y permisos de acceso.',0.98,2.88,6.4,1.55,{fontSize:25,bold:true,color:C.navy});
 card(s,8.05,2.03,4.62,1.72,'Identidad','Correo y contraseña con Firebase Authentication.',C.teal);
 card(s,8.05,3.94,4.62,1.84,'Datos y continuidad','Firestore, reglas por propietario y caché persistente.',C.blue);
 badge(s,'RESULTADO ESPERADO',0.67,6.2,2.35,'E8EEFF',C.blue); text(s,'Tareas accesibles, privadas y disponibles sin conexión temporal.',3.22,6.22,9.0,0.3,{fontSize:15,color:C.muted});
}
// 04 · Tecnologías
{
 const s=slide();header(s,4,'Herramientas','Tecnologías utilizadas','Cada herramienta cumple una responsabilidad concreta en el proyecto.');
 const a=[['Ionic','Componentes de interfaz móvil'],['Angular','Estructura y vistas de la aplicación'],['TypeScript','Lógica y validación tipada'],['Capacitor','Integración de la app web con Android'],['Firebase','Authentication y Cloud Firestore'],['Android Studio','Proyecto Android y emulador'],['GitHub','Código, documentación y evidencias']];
 a.forEach((v,i)=>{let col=i%4,row=Math.floor(i/4),x=0.66+col*3.16,y=1.97+row*2.04; box(s,x,y,2.92,1.78); badge(s,String(i+1).padStart(2,'0'),x+0.2,y+0.2,0.52,'E8EEFF',C.blue); text(s,v[0],x+0.2,y+0.71,2.55,0.33,{fontSize:18,bold:true,color:C.navy});text(s,v[1],x+0.2,y+1.15,2.55,0.38,{fontSize:12.4,color:C.muted});});
}
// 05 · Justificación
{
 const s=slide();header(s,5,'Decisión tecnológica','¿Por qué Firestore y NoSQL?','La elección responde al modelo de tareas, los permisos y la conectividad.');
 card(s,0.67,2.0,3.82,2.6,'Modelo documental','Cada tarea es un documento con campos simples, agrupado bajo el usuario propietario.');
 card(s,4.76,2.0,3.82,2.6,'Sincronización','El SDK conserva datos en caché y encola escrituras mientras no hay conexión.',C.teal);
 card(s,8.85,2.0,3.82,2.6,'Acceso desde la nube','Los datos sincronizados pueden recuperarse en otros dispositivos autenticados.',C.gold);
 box(s,0.67,5.05,12,1.2,'E8EEFF','E8EEFF'); text(s,'Responsabilidad compartida',0.95,5.29,3.7,0.32,{fontSize:16,bold:true,color:C.blue}); text(s,'Reglas, privacidad, cuotas, respaldo y mantenimiento siguen siendo responsabilidad del desarrollador.',4.45,5.24,7.8,0.55,{fontSize:15,color:C.text});
}
// 06 · Arquitectura
{
 const s=slide();header(s,6,'Arquitectura','Comunicación entre componentes','El cliente no sustituye las reglas: la autorización se aplica en Firestore.');
 card(s,0.68,2.1,3.55,2.55,'Android','Ionic + Angular\nCapacitor / WebView\nCaché local y cola de cambios');
 card(s,4.85,1.8,3.6,1.8,'Firebase Authentication','Identifica al estudiante mediante correo y contraseña.',C.teal);
 card(s,9.05,2.1,3.6,2.55,'Cloud Firestore','Documentos por usuario\nSecurity Rules\nSincronización al reconectar',C.gold);
 line(s,4.25,2.7,4.72,2.7,C.blue,2); text(s,'→',4.32,2.43,0.38,0.43,{fontSize:25,color:C.blue,align:'center'});
 line(s,8.47,2.7,8.96,2.7,C.blue,2); text(s,'→',8.52,2.43,0.38,0.43,{fontSize:25,color:C.blue,align:'center'});
 box(s,4.85,4.0,3.6,1.65,'E8EEFF','E8EEFF'); text(s,'UID autenticado',5.1,4.3,3.1,0.33,{fontSize:18,bold:true,color:C.blue,align:'center'}); text(s,'La regla compara el UID con la ruta.',5.1,4.8,3.1,0.42,{fontSize:13,color:C.text,align:'center'});
}
// 07 · Modelo
{
 const s=slide();header(s,7,'Diseño de datos','Modelo de colecciones y campos','La identidad del documento y la ruta vinculan cada tarea con su dueño.');
 box(s,0.68,1.96,11.97,0.68,C.navy,C.navy); text(s,'users / {uid} / tasks / {id}',1.02,2.13,11.2,0.31,{fontFace:'Consolas',fontSize:20,color:C.white,bold:true});
 const rows=[['{id}','Identificador único del documento de tarea'],['owner','UID del estudiante propietario'],['title','Descripción obligatoria, de 1 a 120 caracteres'],['dueDate','Fecha límite en formato AAAA-MM-DD'],['completed','Estado booleano: pendiente o completa']];
 rows.forEach((r,i)=>{let y=2.96+i*0.65; box(s,0.68,y,11.97,0.55,i%2?C.white:'EAF0FC',i%2?C.line:'EAF0FC');text(s,r[0],0.94,y+0.13,2.2,0.27,{fontFace:'Consolas',fontSize:15,bold:true,color:C.blue});text(s,r[1],3.0,y+0.13,9.2,0.28,{fontSize:15,color:C.text});});
}
// 08 · Bocetos editables
{
 const s=slide();header(s,8,'Diseño de interfaz','Tres pantallas, un flujo sencillo','Bocetos editables; las capturas reales aparecen en la siguiente diapositiva.');
 const a=[['01','Inicio de sesión',['Correo','Contraseña','Iniciar sesión']],['02','Listado de tareas',['Mis tareas','☐ Tarea · fecha','Editar / Eliminar']],['03','Formulario',['Título','Fecha límite','Guardar / Cancelar']]];
 a.forEach((v,i)=>{let x=0.86+i*4.18;box(s,x,1.95,3.3,4.45,C.white,C.line);badge(s,v[0],x+0.24,2.2,0.55);text(s,v[1],x+0.25,2.75,2.8,0.4,{fontSize:18,bold:true,color:C.navy}); v[2].forEach((t,j)=>{box(s,x+0.25,3.4+j*0.76,2.8,0.54,j===2?'E8EEFF':C.light,j===2?'E8EEFF':C.line);text(s,t,x+0.38,3.55+j*0.76,2.55,0.24,{fontSize:13,color:j===2?C.blue:C.muted,align:j===2?'center':'left'});});});
}
// 09 · Capturas aportadas
{
 const s=slide();header(s,9,'Evidencia de interfaz','Aplicación ejecutada en Android','Capturas reales aportadas por el estudiante; el ejemplo visible corresponde a la cuenta A.');
 screen(s,'usuario-01-acceso.png',0.72,1.94,3.85,4.8,'Inicio de sesión','Campos de correo y contraseña');
 screen(s,'usuario-02-lista-vacia.png',4.75,1.94,3.85,4.8,'Listado vacío','Cuenta A sin tareas');
 screen(s,'usuario-03-formulario.png',8.78,1.94,3.85,4.8,'Nueva tarea','Título y fecha introducidos');
}
// 10 · CRUD
{
 const s=slide();header(s,10,'Funcionalidad','Operaciones CRUD y confirmación','El estudiante informa que el flujo funciona para A y B. Las capturas muestran la cuenta A.');
 const items=[['usuario-04-tarea-creada.png','Crear / consultar','Tarea visible'],['usuario-05-edicion.png','Editar','Cambio de fecha'],['usuario-06-confirmacion.png','Completar / eliminar','Confirmación mostrada'],['usuario-07-lista-final.png','Resultado final','Listado vacío']];
 items.forEach((v,i)=>screen(s,v[0],0.55+i*3.17,2.05,3.02,4.56,v[1],v[2]));
}
// 11 · Seguridad
{
 const s=slide();header(s,11,'Identidad y permisos','Autenticación y seguridad','Autenticación identifica; autorización determina qué datos puede usar la identidad.');
 card(s,0.7,2.02,7.7,1.65,'Dos cuentas de prueba','A y B usan correo y contraseña. El estudiante informa que probó ambas.');
 card(s,0.7,3.83,7.7,1.8,'Reglas de Firestore','request.auth.uid debe coincidir con el propietario. B recibió HTTP 403 al acceder directamente a tareas de A; su propia lista respondió HTTP 200.',C.teal);
 screen(s,'listado-cuenta-b.png',8.7,1.94,3.9,4.82,'Aislamiento observado','B no ve la tarea creada por A');
}
// 12 · Validaciones
{
 const s=slide();header(s,12,'Formularios y estados','Validaciones y mensajes','Es importante separar lo implementado de lo observado en la prueba.');
 screen(s,'titulo-vacio.png',0.72,1.95,3.7,4.85,'Título vacío','Agente: mensaje de error visible');
 card(s,4.72,2.02,7.88,1.6,'Probado en emulador','Título vacío con fecha válida: no se guardó y se mostró el mensaje de validación.');
 card(s,4.72,3.85,7.88,1.95,'Implementado en la interfaz','Mensajes de carga, error y ausencia de datos. La ausencia de datos se observa en las capturas; no se registró una prueba específica para todos los estados de carga y error.',C.teal);
}
// 13 · Offline
{
 const s=slide();header(s,13,'Conectividad','Trabajo sin conexión','Se partió de una sesión iniciada y se activó el modo avión.');
 screen(s,'aviso-modo-avion.png',0.72,1.96,3.5,4.82,'Aviso de desconexión','Corregido y observado por el agente');
 screen(s,'tarea-modo-avion.png',4.4,1.96,3.5,4.82,'Escritura pendiente','Tarea creada sin Internet');
 card(s,8.1,2.15,4.55,3.35,'Qué ocurrió','La tarea se mostró con «Pendiente de sincronización». Firestore conservó la escritura en la caché local.\n\nEl aviso general falló inicialmente; se corrigió usando Capacitor Network.',C.teal);
}
// 14 · Persistencia
{
 const s=slide();header(s,14,'Continuidad','Persistencia y sincronización','La misma tarea se conservó al cerrar, abrir y recuperar la conexión.');
 screen(s,'tarea-tras-reapertura.png',0.72,1.96,3.5,4.82,'Tras reapertura','La escritura seguía pendiente');
 screen(s,'tarea-sincronizada.png',4.4,1.96,3.5,4.82,'Tras reconectar','Desaparece el indicador pendiente');
 box(s,8.1,2.07,4.55,3.76); badge(s,'CONSULTA DIRECTA',8.38,2.36,2.25,'E8EEFF',C.blue); text(s,'HTTP 200',8.42,2.98,3.8,0.57,{fontSize:30,bold:true,color:C.teal}); text(s,'La API REST de Firestore devolvió la tarea de A con el título y la fecha esperados.',8.42,3.72,3.85,1.12,{fontSize:16}); text(s,'Vídeo: evidencias/reapertura-agenda.mp4\nCierre forzado mediante ADB.',8.42,5.07,3.85,0.55,{fontSize:11.5,color:C.muted});
}
// 15 · Tabla de resultados
{
 const s=slide();header(s,15,'Registro de pruebas','Resultados observados','Fuente: PRUEBAS.md y capturas reales. No se atribuyen al agente las pruebas manuales del estudiante.');
 const cols=[0.73,3.55,6.17,10.63], widths=[2.75,2.52,4.38,1.96];
 s.addShape(S.rect,{x:0.73,y:1.92,w:11.86,h:0.53,line:{color:C.navy},fill:{color:C.navy}});
 ['Prueba','Esperado','Resultado obtenido','Estado'].forEach((t,i)=>text(s,t,cols[i]+0.12,2.07,widths[i]-0.2,0.22,{fontSize:12.5,bold:true,color:C.white}));
 const rows=[['CRUD A / B','Operar con ambas','Éxito reportado por estudiante','Manual'],['Título vacío','Rechazar','Mensaje claro; no se guardó','Verificado'],['Acceso B → A','Denegar acceso','REST: HTTP 403','Verificado'],['Modo avión','Guardar local','Tarea pendiente en caché','Verificado'],['Reconexión','Sincronizar','REST: HTTP 200','Verificado'],['Reapertura','Recuperar','Tarea conservada; vídeo','Verificado']];
 rows.forEach((r,i)=>{let y=2.45+i*0.57;s.addShape(S.rect,{x:0.73,y,w:11.86,h:0.57,line:{color:C.line,width:0.5},fill:{color:i%2?C.white:'EAF0FC'}});r.forEach((t,j)=>text(s,t,cols[j]+0.12,y+0.13,widths[j]-0.2,0.31,{fontSize:12.2,color:j===3?(i===0?C.blue:C.teal):C.text,bold:j===3}));});
 text(s,'Evidencias: capturas del estudiante y del agente, lectura-firestore.md y reapertura-agenda.mp4.',0.75,6.15,11.8,0.35,{fontSize:12.5,color:C.muted});
}
// 16 · Reflexión
{
 const s=slide();header(s,16,'Reflexión técnica','Cuatro preguntas para la exposición','Respuestas basadas en el funcionamiento y los límites de la solución.');
 card(s,0.68,1.96,5.86,1.92,'¿Autenticación o autorización?','La primera verifica quién es el usuario; la segunda decide qué recursos puede usar.');
 card(s,6.8,1.96,5.86,1.92,'¿Dos dispositivos editan a la vez?','En cambios concurrentes del mismo campo, prevalece la última escritura recibida por Firestore.',C.teal);
 card(s,0.68,4.13,5.86,1.92,'¿Operaciones innecesarias?','Listeners duplicados, recargas repetidas y guardar cada pulsación generan más lecturas o escrituras.',C.gold);
 card(s,6.8,4.13,5.86,1.92,'¿Antes de publicar?','Ampliar pruebas, revisar accesibilidad, privacidad, dependencias, cuotas y manejo de conflictos.',C.blue);
}
// 17 · Conclusiones
{
 const s=slide();header(s,17,'Cierre','Conclusiones y mejoras futuras','Una base funcional con límites de prueba transparentes.');
 box(s,0.7,2.0,5.75,3.9); text(s,'CONCLUSIONES',1.02,2.31,4.9,0.3,{fontSize:12,bold:true,color:C.blue,charSpacing:1}); text(s,'La nube permite recuperar tareas entre dispositivos.\n\nLas reglas protegen los datos incluso ante solicitudes directas.\n\nLa caché conserva cambios durante una desconexión.',1.02,2.93,5.0,2.55,{fontSize:17,color:C.text});
 box(s,6.74,2.0,5.88,3.9);text(s,'MEJORAS FUTURAS',7.06,2.31,5.0,0.3,{fontSize:12,bold:true,color:C.teal,charSpacing:1}); text(s,'Ampliar pruebas automatizadas y en más dispositivos.\n\nGestionar conflictos y accesibilidad.\n\nRevisar vulnerabilidades y supervisar consumo.',7.06,2.93,5.04,2.55,{fontSize:17,color:C.text});
}
// 18 · Entregables
{
 const s=slide();header(s,18,'Entrega','Repositorio y entregables finales','El repositorio contiene código, reglas, documentación y evidencias del proyecto.');
 box(s,0.72,2.05,11.9,1.45,'E8EEFF','E8EEFF'); text(s,'REPOSITORIO OFICIAL',1.04,2.32,4.7,0.26,{fontSize:11,bold:true,color:C.blue,charSpacing:1}); text(s,repo,1.04,2.76,10.95,0.37,{fontSize:18,bold:true,color:C.blue,hyperlink:{url:repo},underline:{color:C.blue}});
 card(s,0.72,3.91,3.77,1.74,'Presentación','Presentacion-Agenda-Academica.pptx'); card(s,4.77,3.91,3.77,1.74,'Resultados','PRUEBAS.md y carpeta evidencias/',C.teal);card(s,8.82,3.91,3.8,1.74,'Proyecto','Código fuente y firestore.rules',C.gold);
 text(s,'Gracias',0.76,6.2,5,0.45,{fontSize:24,bold:true,color:C.navy}); text(s,'Luis Alexander Delgado Mejía  ·  ESPAM MFL',6.3,6.29,6.1,0.24,{fontSize:12,color:C.muted,align:'right'});
}

pptx.writeFile({fileName:process.argv[2] || path.join(__dirname,'Presentacion-Agenda-Academica.pptx')});
