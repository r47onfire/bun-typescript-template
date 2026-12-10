import { parseHTML } from "linkedom";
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
                    const { document } = parseHTML(html);
                    Prism.highlightAllUnder(document);
                    return {
                        contents: document.toString(),
                        loader: "html",
                    };
                });
            },
        },
    ],
});

console.log("Web Build OK");
