
class Alumno {
    constructor (nombre,edad,carrera) {
      this.nombre= nombre;
      this.edad = edad;
      this.carrera = carrera; 
    }

mostrarInfo() {
  console.log ('Nombre: ${this.nombre}, Edad:${this.edad}, Carrera:${this.carrera}');
}
}
const Alumno1 = new Alumno("Hikaru Utada" ,17, "Veterinaria")
console.log(Alumno1)
console.log(Alumno1.nombre)

//Ejemplo 2:

class BandaMusical {
  constructor (nombre,genero,integrantes,discos) {
    this.nombre= nombre;
    this.genero = genero;
    this.integrantes = integrantes;
    this.discos= discos; 
  }

  listarDiscos() {
    console.log("Discos:",this.discos.join (","));
  }     
}
const BandaMusical1 = new BandaMusical("JavaJavascript","rock suave","4","Boobstrap")
console.log(BandaMusical1)
console.log(BandaMusical1.nombre)

//Ejemplo3: 

class Perro {
constructor (nombre,raza,edad) {
    this.nombre =nombre;
    this.raza = raza;
    this.edad = edad;
  }

  mostrarInfo () {
 console.log ('Nombre:${this.nombre}, Raza:${this.raza}, Edad:${this.edad}'); 
  }

ladrar () {
console.log("¡Guau guau!");
}
}
const Perro1 = new Perro ("lizzy","Quiltro","5")
console.log(Perro1)
Perro1.ladrar()


