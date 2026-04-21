class Producto {
  constructor(id, nombre, precio) {
    this.id = id;
    this.nombre = nombre;
    this.precio = precio;
  }

  calcularTotal(cantidad) {
    return this.precio * cantidad;
  }
}

class ProductoCuidadoPersonal extends Producto {
  constructor(id, nombre, precio, garantia) {
    super(id, nombre, precio);
    this.garantia = garantia;
  }

  calcularTotal(cantidad) {
    const total = super.calcularTotal(cantidad);
    return total + this.garantia;
  }
}

const producto1 = new ProductoCuidadoPersonal(1, "Crema", 20000, 5000);

const precioTotal = producto1.calcularTotal(2);

console.log(`Precio Total: $${precioTotal}`);