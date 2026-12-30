import { makeBlocks } from "./blocks.js";
import { layerEdges } from "./edges.js";
import { makeItems } from "./items.js";
import { emit } from "./output.js";
import { placeAcross, spreadParts } from "./positions.js";
import { placePorts, placeTracks } from "./routes.js";
import { measureSheet } from "./sheet.js";

export function arrange(graph) {
  const horizontal = graph.direction === "LR" || graph.direction === "RL";
  const mirrored = graph.direction === "RL" || graph.direction === "BT";
  const parentOf = new Map(graph.clusters.map((c) => [c.index, c.parent]));
  const framesOf = (c) => (c === null || c === undefined ? [] : [c, ...framesOf(parentOf.get(c))]);

  const edges = layerEdges(graph, framesOf);
  const { flow, layerCount } = edges;
  const made = makeItems(graph, edges, framesOf, horizontal);
  const { items, segments } = made;

  const tree = makeBlocks(graph, items, flow, horizontal);
  placeAcross(graph, made, tree, layerCount);
  spreadParts(tree.blocks);

  placePorts(items, segments, horizontal);
  const trackCount = placeTracks(segments, layerCount);
  const sheet = measureSheet(made, tree, { layerCount, trackCount, framesOf, horizontal, mirrored });
  return {
    emit: (cuts) => emit(made, edges, sheet, { horizontal, mirrored }, cuts),
    size: (cuts) => sheet.outerSize(sheet.fold(cuts)),
    lines: (cuts) => sheet.fold(cuts).lines,
    cuttable: sheet.cuttable,
  };
}
