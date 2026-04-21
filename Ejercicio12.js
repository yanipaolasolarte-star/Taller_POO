class Universidad {
  constructor(nombre) {
    this.nombre = nombre;
    this.departamentos = [];
  }

  agregarDepartamento(dep) {
    if (this.departamentos.includes(dep)) {
      return `El departamento "${dep}" ya existe.`;
    }
    this.departamentos.push(dep);
    return `Departamento "${dep}" agregado correctamente.`;
  }

  eliminarDepartamento(dep) {
    const index = this.departamentos.indexOf(dep);
    if (index === -1) {
      return `El departamento "${dep}" no existe.`;
    }
    this.departamentos.splice(index, 1);
    return `Departamento "${dep}" eliminado correctamente.`;
  }

  mostrarDepartamentos() {
    if (this.departamentos.length === 0) {
      return `La universidad "${this.nombre}" no tiene departamentos.`;
    }
    return `Departamentos de ${this.nombre}:\n` +
      this.departamentos.map((d, i) => `${i + 1}. ${d}`).join("\n");
  }
}

const uni = new Universidad("Universidad");

console.log("Agregando:");
console.log(uni.agregarDepartamento("Ingeniería"));
console.log(uni.agregarDepartamento("Medicina"));
console.log(uni.agregarDepartamento("Derecho"));
console.log(uni.agregarDepartamento("Medicina"));

console.log("\nLista:");
console.log(uni.mostrarDepartamentos());

console.log("\nEliminando:");
console.log(uni.eliminarDepartamento("Derecho"));
console.log(uni.eliminarDepartamento("Economía"));

console.log("\nActualizado:");
console.log(uni.mostrarDepartamentos());