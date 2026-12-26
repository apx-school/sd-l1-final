import * as jsonfile from "jsonfile";
// El siguiente import no se usa pero es necesario
import "./pelis.json";
// de esta forma Typescript se entera que tiene que incluir
// el .json y pasarlo a la carpeta /dist
// si no, solo usandolo desde la libreria jsonfile, no se dá cuenta
export type SearchOptions = {
  title?: string;
  tag?: string;
};

// no modificar estas propiedades, agregar todas las que quieras
class Peli {
  id!: number;
  title!: string;
  tags!: string[];
}

class PelisCollection {
  getAll(): Promise<Peli[]> {
    const ruta = __dirname + "/pelis.json";
    return jsonfile.readFile(ruta).then((data: Peli[]) => data);
  }

  getById(id: number): Promise<Peli> {
    return this.getAll().then((pelis) => {
      return pelis.find((peli) => peli.id === id)!;
    });
  }

  add(peli: Peli): Promise<boolean> {
    const ruta = __dirname + "/pelis.json";

    return this.getById(peli.id)
      .then((peliExistente) => {
        if (peliExistente) {
          return false;
        }

        return this.getAll().then((data) => {
          data.push(peli);

          return jsonfile.writeFile(ruta, data).then(() => {
            return true;
          });
        });
      })
      .catch(() => {
        return false;
      });
  }

  search(options: SearchOptions): Promise<Peli[]> {
    return this.getAll().then((pelis) => {
      return pelis.filter((peli) => {
        const titleMatches =
          options.title === undefined ||
          peli.title.toLowerCase().includes(options.title.toLowerCase());

        const tagMatches =
          options.tag === undefined || peli.tags.includes(options.tag);

        return titleMatches && tagMatches;
      });
    });
  }
}

export { PelisCollection, Peli };
