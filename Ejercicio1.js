class Persona {
    constructor(nombre, edad, pais) {
        this.nombre = nombre;
        this.edad = edad;
        this.pais = pais;
    }
    detalle() {
        return `Hola, mi nombre es ${this.nombre}, tengo ${this.edad} años y soy de ${this.pais}`;
    }   
}

let persona = new Persona("Juan", 30, "EEUU");
console.log(persona.detalle());
