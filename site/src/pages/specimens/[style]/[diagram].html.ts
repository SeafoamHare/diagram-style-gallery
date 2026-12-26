import type { APIRoute, InferGetStaticPropsType } from "astro";
import { styles } from "../../../gallery";

export const getStaticPaths = () => styles.flatMap((style) => style.specimens.map(({ diagram, html }) => ({ params: { style: style.id, diagram }, props: { html } })));

export const GET: APIRoute<InferGetStaticPropsType<typeof getStaticPaths>> = ({ props }) => new Response(props.html);
