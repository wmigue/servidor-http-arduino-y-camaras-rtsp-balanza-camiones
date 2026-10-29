# README - MEDIAMTX + CAMARA rtsp

## OBJETIVO

Ejecutar MediaMTX (servidor rtsp) en Windows y mostrar la camara Tapo C210 y otras que admitan protocolo RTSP desde un navegador.
MediaMTX puede iniciarse automaticamente al entrar a Windows, mientras que la
conexion RTSP con la camara se solicita bajo demanda cuando alguien abre el video.

IMPORTANTE: el inicio automatico mantiene MediaMTX ejecutandose, pero no deberia
mantener la conexion RTSP activa si la configuracion bajo demanda funciona y no
hay reproductores conectados.

1. DESCARGAR MEDIAMTX

---

1. Abrir la pagina oficial:
   https://github.com/bluenviron/mediamtx/releases

2. Descargar el ZIP de Windows de 64 bits (windows_amd64).

3. Extraer el ZIP.

4. Crear la carpeta:
   C:\\mediamax

5. Copiar mediamtx.exe dentro de C:\\mediamax.

6. CONFIGURAR LA CAMARA

---

Archivo de configuracion:
C:\\mediamax\\mediamtx.yml

Abrirlo con el Bloc de notas. Si no existe, crear uno nuevo y guardarlo como
mediamtx.yml (en el cuadro Guardar, elegir "Todos los archivos" para evitar
que quede como mediamtx.yml.txt).

Configuracion de ejemplo:

paths:
tapo:
source: rtsp://USUARIO:CONTRASEÑA@192.168.0.101:554/stream2
sourceOnDemand: yes
sourceOnDemandStartTimeout: 10s
sourceOnDemandCloseAfter: 10s

Reemplazar USUARIO y CONTRASEÑA por las credenciales RTSP reales de la camara.
Si ya existe una seccion "paths:", agregar "tapo:" dentro de ella; no duplicar
la seccion "paths:".

Nota: conservar la URL RTSP que ya funciona en la instalacion. La ruta /stream2
es la usada habitualmente para el substream, pero puede variar segun la
configuracion de la camara.

3. PROBAR MEDIAMTX MANUALMENTE

---

Abrir CMD y ejecutar:

cd /d C:\\mediamax
mediamtx.exe

Dejar abierta esa ventana mientras se prueba. En el navegador, abrir:

http://localhost:8888/tapo

La ruta y la camara deben estar configuradas y accesibles para que se vea el video.
Si Windows pregunta por el Firewall, permitir el acceso en la red que corresponda.

Para detener MediaMTX manualmente, volver a la ventana CMD y presionar:

Ctrl + C

4. INICIAR MEDIAMTX AUTOMATICAMENTE AL ENTRAR A WINDOWS SIN VENTANA

---

Crear este archivo:
C:\\mediamax\\iniciar_mediamtx.vbs

Contenido:

Set WshShell = CreateObject("WScript.Shell")
WshShell.Run """C:\mediamax\mediamtx.exe""", 0, False
Set WshShell = Nothing

Luego:

1. Presionar Win + R.
2. Escribir: shell:startup
3. Presionar Enter.
4. Crear un acceso directo al archivo C:\\mediamax\\iniciar_mediamtx.vbs
5. Copiar ese acceso directo a la carpeta de Inicio que se abrio.

La proxima vez que inicies sesion en Windows, MediaMTX arrancara automaticamente.
Esto se ejecuta al iniciar sesion, no necesariamente antes de iniciar sesion.

5. CONEXION BAJO DEMANDA: NO CONECTARSE TODO EL DIA

---

En mediamtx.yml, la ruta tapo debe tener estas opciones:

sourceOnDemand: yes
sourceOnDemandStartTimeout: 10s
sourceOnDemandCloseAfter: 10s

Funcionamiento esperado:

- Al abrir un reproductor que solicita el video, MediaMTX conecta con la camara.
- Al cerrar el reproductor, espera 10 segundos.
- Si no quedan clientes solicitando el video, cierra la conexion RTSP con la camara.
- MediaMTX sigue ejecutandose en Windows, listo para la siguiente solicitud.

Cerrar la pestaña o el reproductor al terminar. Un reproductor que quede abierto,
incluido en segundo plano, puede mantener la conexion activa.

Despues de cambiar mediamtx.yml, reiniciar MediaMTX para aplicar los cambios.

6. ACCESO DESDE OTRA PC

---

En la misma PC donde corre MediaMTX:
http://localhost:8888/tapo

Desde otra PC de la red local, reemplazar localhost por la IP local de la PC
que ejecuta MediaMTX. Por ejemplo:
http://192.168.0.50:8888/tapo

El ejemplo 192.168.0.50 es ilustrativo: usar la IP real de esa PC.
Puede ser necesario permitir el puerto 8888 en el Firewall de Windows.

7. SI NO FUNCIONA

---

- Confirmar que mediamtx.exe este en C:\\mediamax.
- Confirmar que el archivo se llame mediamtx.yml y no mediamtx.yml.txt.
- Confirmar usuario, contraseña y URL RTSP de la camara.
- Revisar los mensajes que aparecen en la ventana de MediaMTX.
- Probar primero desde la misma PC con http://localhost:8888/tapo.
- Si se modifica la configuracion, reiniciar MediaMTX.
- Si se quiere detener por completo, usar Ctrl + C en la ventana del programa.

## SEGURIDAD

No compartir este README si contiene la URL RTSP con usuario y contraseña reales.
No publicar el puerto de la camara ni el de MediaMTX directamente en Internet.
