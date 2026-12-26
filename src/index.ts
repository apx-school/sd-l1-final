import minimist from "minimist";
import { PelisController } from "./controllers";

async function main() {
  const params = minimist(process.argv.slice(2));
  const [command, idArg] = params._;
  const controller = new PelisController();

  if (command === "add") {
    const tags =
      params.tags === undefined
        ? []
        : Array.isArray(params.tags)
          ? params.tags
          : [params.tags];

    const added = await controller.add({
      id: Number(params.id),
      title: params.title,
      tags,
    });

    console.log(added);
    return;
  }

  if (command === "get" && idArg !== undefined) {
    console.log(await controller.get({ id: Number(idArg) }));
    return;
  }

  if (command === "search") {
    console.log(
      await controller.get({
        search: {
          title: params.title,
          tag: params.tag,
        },
      }),
    );
    return;
  }

  if (command === undefined) {
    console.log(await controller.get());
    return;
  }

  console.error(`Comando desconocido: ${command}`);
  process.exitCode = 1;
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
