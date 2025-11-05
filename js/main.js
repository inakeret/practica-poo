/**
 * Clase Libro
 */
class Libro{
    /**
     * Constructor Libro
     * @param {string} titulo 
     * @param {string} autor 
     * @param {number} isbn 
     * @param {string} prestado 
     */
    constructor(titulo,autor,isbn){
        this.titulo = titulo
        this.autor = autor
        this.isbn = isbn
        this._prestado = "Disponible"
    }

    /**
     * Cambia el valor de estado a "Prestado"
     */
    prestar(){
        this._prestado="Prestado"
    }

    /**
     * Cambia el valor de estado a "Disponible"
     */
    devolver(){
        this._prestado="Disponible"
    }
    /**
     * Devuelve el estado del libro
     * @returns {string}
     */
    get getEstado(){
        return this._prestado
    }
}
const libro = new Libro("Cien años de soledad", "Gabriel García Márquez", "11111");
console.log(libro.getEstado); // "Disponible"
libro.prestar();
console.log(libro.getEstado); // "Prestado"

class Biblioteca{
    /**
     * Constuctor de Biblioteca
     * @param {string} nombre 
     * @param {Array<Libro>} libros 
     */
    constructor(nombre,libros){
        this.nombre = nombre
        this.libros = libros
    }

    /**
     * Agrega un libro a la coleccion
     * @param {Libro} libro 
     */
    agregarLibro(libro){
        this.libros.push(libro)
    }

    /**
     * Si hay un libro con el isbn pasado como argumento se devuelve el libro
     * @param {string} isbn 
     * @returns {Libro}
     */
    buscarPorISBN(isbn){
        return this.libros.find(elemento=> elemento.isbn == isbn)
    }

    /**
     * Cambia el estado del libro con la isbn pasada como argumento a "Prestado"
     * @param {string} isbn 
     */
    prestarLibro(isbn){
        this.libros.find(elemento=> elemento.isbn == isbn).prestar()
    }

    /**
     * Cambia el estado del libro con la isbn pasado como argumento a "Disponible"
     * @param {string} isbn 
     */
    devolverLibro(isbn){
        this.libros.find(elemento=> elemento.isbn == isbn).devolver()
    }

    /**
     * Muestra en la consola todos los libros de la colección
     */
    mostrarLibros(){
        this.libros.forEach(libro => {
            console.log(`Título: ${libro.titulo}, autor: ${libro.autor}, ISBN: ${libro.isbn}, estado: ${libro.getEstado}`)
        })
    }
}

const biblio = new Biblioteca("Biblioteca Central",[libro]);
const libro1 = new Libro("1984", "George Orwell", "12345");

biblio.agregarLibro(libro1);
biblio.prestarLibro("12345");
biblio.mostrarLibros(); // muestra el libro como "Prestado"

const libro2 = new Libro("El Quijote", "Miguel de Cervantes", "12333");
biblio.agregarLibro(libro2)
console.log(biblio.buscarPorISBN(12333))
biblio.devolverLibro(12345)
biblio.mostrarLibros();