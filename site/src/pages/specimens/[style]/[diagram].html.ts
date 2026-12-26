import type { APIRoute, InferGetStaticPropsType } from "astro";
import { specimenHtml } from "../../../gallery";
import { styles } from "../../../styles";

export const getStaticPaths = () => styles.flatMap((style) => style.specimens.map((diagram) => ({ params: { style: style.id, diagram }, props: { html: specimenHtml(style, diagram) } })));

export const GET: APIRoute<InferGetStaticPropsType<typeof getStaticPaths>> = ({ props }) => new Response(props.html);
