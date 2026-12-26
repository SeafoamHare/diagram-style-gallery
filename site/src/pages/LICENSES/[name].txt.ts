import type { APIRoute, InferGetStaticPropsType } from "astro";

const licences = import.meta.glob<string>("../../../../LICENSES/*.txt", { eager: true, import: "default", query: "?raw" });

export const getStaticPaths = () => Object.entries(licences).map(([path, text]) => ({ params: { name: path.replace(/^.*\/|\.txt$/g, "") }, props: { text } }));

export const GET: APIRoute<InferGetStaticPropsType<typeof getStaticPaths>> = ({ props }) => new Response(props.text);
