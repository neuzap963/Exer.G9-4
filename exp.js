export class Piano {
  tocar() {
    return "plim plim";
  }
}

export class Guitarra {
  tocar() {
    return "tring tring";
  }
}

export class Tambor {
  tocar() {
    return "bum bum";
  }
}

export class Circulo {
  constructor(raio) {
    this.raio = raio;
  }

  obterArea() {
    return `Área do círculo: ${Math.PI * this.raio * this.raio}`;
  }
}

export class Cuadrado {
  constructor(lado) {
    this.lado = lado;
  }

  obterArea() {
    return `Área do quadrado: ${this.lado * this.lado}`;
  }
}

export class Foto {
  mostrarContenido() {
    return "Mostrando imagem";
  }
}

export class Video {
  mostrarContenido() {
    return "Reproduzindo vídeo";
  }
}

export class Leon {
  comer() {
    return "Comendo carne";
  }
}

export class Vaca {
  comer() {
    return "Comendo pasto";
  }
}

export class EmailNotificador {
  enviar(mensagem) {
    return `Email enviado: ${mensagem}`;
  }
}

export class SMSNotificador {
  enviar(mensagem) {
    return `SMS enviado: ${mensagem}`;
  }
}

export class Nave {
  constructor(nombre, vida) {
    this.nombre = nombre;
    this.vida = vida;
  }

  recibirDanio(cantidad) {
    this.vida -= cantidad;

    if (this.vida < 0) this.vida = 0;
  }

  atacar(objetivo) {}
}

export class NaveAtaque extends Nave {
  atacar(objetivo) {
    objetivo.recibirDanio(20);
  }
}

export class NaveDefensa extends Nave {
  atacar(objetivo) {
    objetivo.recibirDanio(10);
  }
}

export function combate(nave1, nave2, callback) {
  while (nave1.vida > 0 && nave2.vida > 0) {
    nave1.atacar(nave2);

    if (nave2.vida > 0) {
      nave2.atacar(nave1);
    }
  }

  const ganador = nave1.vida > 0 ? nave1.nombre : nave2.nombre;

  callback(ganador);
}