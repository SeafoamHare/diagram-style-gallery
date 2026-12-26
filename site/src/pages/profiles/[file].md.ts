import type { APIRoute, InferGetStaticPropsType } from "astro";
import { LANGS } from "../../addresses";
import { specMarkdown } from "../../documents/spec";
import { styles } from "../../gallery";

export const getStaticPaths = () => LANGS.flatMap((lang) => styles.map((style) => ({ params: { file: lang === "en" ? `${style.id}.en` : style.id }, props: { style, lang } })));

export const GET: APIRoute<InferGetStaticPropsType<typeof getStaticPaths>> = ({ props }) => new Response(specMarkdown(props.style, props.lang));
