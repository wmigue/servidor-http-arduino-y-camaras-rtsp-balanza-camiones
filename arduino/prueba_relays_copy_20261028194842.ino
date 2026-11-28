#include <SPI.h>
#include <Ethernet.h>

const int PIN_RELE = 6;

// Cambiá esta MAC si ya tenés otro dispositivo con la misma.
byte mac[] = { 0x02, 0xA1, 0xB2, 0xC3, 0xD4, 0xE5 };

// Verificá que esta IP esté libre en tu red.
IPAddress ip(192, 168, 4, 113);
EthernetServer server(80);

// La mayoría de estos módulos de relé son activos en LOW.
bool balizaEncendida = false;

void aplicarEstado() {
  digitalWrite(PIN_RELE, balizaEncendida ? LOW : HIGH);
}

void responder(EthernetClient &cliente, int codigo,
               const char *estado) {
  cliente.print("HTTP/1.1 ");
  cliente.println(codigo == 200 ? "200 OK" : "400 Bad Request");
  cliente.println("Content-Type: text/plain; charset=utf-8");
  cliente.println("Access-Control-Allow-Origin: *");
  cliente.println("Cache-Control: no-store");
  cliente.println("Connection: close");
  cliente.println();
  cliente.println(estado);
}

void setup() {
  pinMode(PIN_RELE, OUTPUT);

  // Evita activar la baliza al iniciar, para un relé activo en LOW.
  digitalWrite(PIN_RELE, HIGH);

  Ethernet.init(10);  // CS habitual del W5100
  Ethernet.begin(mac, ip);
  delay(1000);

  server.begin();

  Serial.begin(9600);
  Serial.print("Servidor iniciado en http://");
  Serial.println(Ethernet.localIP());
}

void loop() {
  EthernetClient cliente = server.available();
  if (!cliente) return;

  String peticion = cliente.readStringUntil('\n');
  peticion.trim();

  // Descarta el resto de los encabezados HTTP.
  while (cliente.connected()) {
    String linea = cliente.readStringUntil('\n');
    if (linea == "\r" || linea.length() == 0) break;
  }

  if (peticion.startsWith("GET /relay?state=on ")) {
    balizaEncendida = true;
    aplicarEstado();
    responder(cliente, 200, "Baliza encendida");
  } 
  else if (peticion.startsWith("GET /relay?state=off ")) {
    balizaEncendida = false;
    aplicarEstado();
    responder(cliente, 200, "Baliza apagada");
  } 
  else if (peticion.startsWith("GET /status ")) {
    responder(cliente, 200,
              balizaEncendida ? "on" : "off");
  } 
  else {
    responder(cliente, 400, "Orden no valida");
  }

  delay(1);
  cliente.stop();
}