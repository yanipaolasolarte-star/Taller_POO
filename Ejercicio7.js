class Libro {
  constructor(t, a, anio) {
    this.t = t;
    this.a = a;
    this.anio = anio;
  }

  mostrar() {
    console.log(this.t, this.a, this.anio);
  }
}

class Ebook extends Libro {
  constructor(t, a, anio, precio) {
    super(t, a, anio);
    this.precio = precio;
  }

  mostrar() {
    console.log(this.t, this.a, this.anio, this.precio);
  }
}

let libro = new Ebook(
   "cien años de soledad",
   "Gabriel García Márquez",
   1982,
   50
  );
libro.mostrar();