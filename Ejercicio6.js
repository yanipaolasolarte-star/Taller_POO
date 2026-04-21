class Empleado {
  constructor(nombre, salario) {
    this.nombre = nombre;
    this.salario = salario;
  }

  salarioAnual() {
    return this.salario * 12;
  }
}

class Gerente extends Empleado {
  constructor(nombre, salario, departamento) {
    super(nombre, salario);
    this.departamento = departamento;
  }

  salarioAnual() {
    return (this.salario * 12) + 1000; // bono
  }
}

let gerente1 = new Gerente("Ana", 2000, "Ventas");
let gerente2 = new Gerente("Luis", 2500, "TI");

console.log(gerente1.salarioAnual());
console.log(gerente2.salarioAnual());