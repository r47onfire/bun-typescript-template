import { parse } from "node-html-parser";
import Prism from "prismjs";
import { build } from "./build-common.js";

await build({
    splitting: true,
    minify: true,
    entrypoints: ["website/index.html"],
    outdir: "./docs",
    naming: {
        entry: "[dir]/[name].[ext]",
        chunk: "[dir]/[hash].[ext]",
        asset: "[dir]/[hash].[ext]",
    },
    plugins: [
        {
            name: "HTML_PROCESS",
            setup(build) {
                build.onLoad({ filter: /\.html$/ }, async (args) => {
                    const html = await Bun.file(args.path).text();
                    const dom = parse(html);
                    Prism.highlightAllUnder(dom as any as HTMLElement);
                    return {
                        contents: dom.outerHTML,
                        loader: "html",
                    };
                });
            },
        },
    ],
});

console.log("Web Build OK");
