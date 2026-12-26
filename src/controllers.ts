import { PelisCollection, Peli } from "./models";

type Options = {
  id?: number;
  search?: {
    title?: string;
    tag?: string;
  };
};

class PelisController {
  model: PelisCollection;

  constructor() {
    this.model = new PelisCollection();
  }

  get(options?: Options): Promise<Peli[]> {
    if (options?.id !== undefined) {
      return this.model.getById(options.id).then((peli) => {
        return peli ? [peli] : [];
      });
    }

    if (options?.search) {
      return this.model.search(options.search);
    }

    return this.model.getAll();
  }

  getOne(options: Options): Promise<Peli> {
    return this.get(options).then((pelis) => {
      return pelis[0];
    });
  }

  add(peli: Peli): Promise<boolean> {
    return this.model.add(peli);
  }
}

export { PelisController };
