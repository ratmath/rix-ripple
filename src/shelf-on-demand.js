/**
 * The RatMath Shelf (@ratmath/rix-bridge) for RiX Ripple formulas, on demand.
 * Users cannot load plugins in a workbook (`.Plugin` is withheld), so the host
 * does it: the first request that mentions `.shelf` imports the bridge, fetches
 * the libraries it names, and from then on every evaluation context this
 * worker builds has `.shelf` installed. Workbooks that never name it fetch
 * nothing.
 */
import { Context, PluginCatalog, parseAndEvaluate } from "../../../rix/src/index.js";

let shelfInstall = null;
let loading = null;

/** Whether text (a formula, a document, a request) mentions the Shelf. */
export function mentionsShelf(text) {
    return /\.shelf\b/.test(String(text ?? ""));
}

/** The installer for new evaluation contexts, or null until the Shelf is enabled. */
export function currentShelfInstall() {
    return shelfInstall;
}

/** Import the bridge (once) and fetch the libraries `text` names. */
export async function enableShelf(text) {
    loading ??= Promise.all([
        import("@ratmath/rix-bridge/browser"),
        import("../../../rix/plugins/bundled.js"),
    ]);
    const [bridge, bundled] = await loading;
    await bridge.preloadShelf(bridge.shelfLibrariesIn(text));
    shelfInstall ??= ({ systemContext, registry }) => {
        // A catalog loads a plugin once, so each context gets its own.
        const catalog = new PluginCatalog();
        bundled.installBundledPlugins(catalog);
        bridge.registerShelf(catalog);
        catalog.load(bridge.metadata.id, {
            context: new Context(),
            registry,
            systemContext,
            loadRix: ({ source, sourcePath, context, registry: pluginRegistry, systemContext: pluginContext }) =>
                parseAndEvaluate(source, { context, registry: pluginRegistry, systemContext: pluginContext, file: sourcePath }),
        });
    };
    return shelfInstall;
}
