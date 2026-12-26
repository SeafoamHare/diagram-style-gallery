import type { APIRoute, InferGetStaticPropsType } from "astro";
import { shortPrompt } from "../../documents/prompt";
import { styles } from "../../gallery";

export const getStaticPaths = () => styles.map((style) => ({ params: { id: style.id }, props: { style } }));

export const GET: APIRoute<InferGetStaticPropsType<typeof getStaticPaths>> = ({ props: { style } }) => {
  const { id, name, category, mode, inspiration, summary, tags, swatches, colours, spec } = style;
  const profile = {
    id, name: name.zh, enName: name.en, category, mode, inspiration: inspiration.zh, summary: summary.zh, tags,
    swatches: swatches.map(({ zh, hex }) => ({ name: zh, hex })), cssVars: colours, spec: spec.zh, prompt: shortPrompt(style, "zh"),
  };
  return new Response(`${JSON.stringify(profile, null, 2)}\n`);
};
