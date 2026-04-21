class Forma {
  area() {
    return 0;
  }
}

class Circulo extends Forma {
  constructor(radio) {
    super();
    this.radio = radio;
  }

  area() {
    return Math.PI * this.radio * this.radio;
  }
}

class Triangulo extends Forma {
  constructor(base, altura) {
    super();
    this.base = base;
    this.altura = altura;
  }

  area() {
    return (this.base * this.altura) / 2;
  }
}

// Crear objetos
let c = new Circulo(5);
let t = new Triangulo(4, 6);

console.log(c.area()); 
console.log(t.area()); 