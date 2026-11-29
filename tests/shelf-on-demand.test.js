import { expect, test } from "bun:test";
import { createRixCelDocument, appendRixCelEvent } from "../../../rix/src/index.js";
import { RixCelEvaluationSession, RIXCEL_WITHHELD_CAPABILITIES, createRixCelEvaluationState } from "../src/evaluation-runtime.js";
import { mentionsShelf } from "../src/shelf-on-demand.js";

const window = { rowStart: 1, rowCount: 2, columnStart: 1, columnCount: 2 };

test("plain workbooks stay synchronous and never touch the Shelf", () => {
    const session = new RixCelEvaluationSession();
    let document = createRixCelDocument({ id: "plain", shape: [1, 2] });
    document = appendRixCelEvent(document, { type: "slot:set", index: [1, 1], source: "1/2 + 1/3", assignmentMode: ":=", view: {} });
    const result = session.handle({ type: "open", document, window });
    expect(result instanceof Promise).toBe(false);
    expect(result.html).toContain("5/6");
    expect(mentionsShelf("shelfLife")).toBe(false);
});

test("a formula that names .shelf enables it, even in an open workbook", async () => {
    const session = new RixCelEvaluationSession();
    let document = createRixCelDocument({ id: "shelf", shape: [2, 2] });
    document = appendRixCelEvent(document, { type: "slot:set", index: [1, 1], source: "7", assignmentMode: ":=", view: {} });
    expect(session.handle({ type: "open", document, window }).html).toContain(">7<");
    const edited = appendRixCelEvent(document, { type: "slot:set", index: [1, 2], source: ".shelf.linalg.Det([[1, 2], [3, 4]]) + grid[1,1]", assignmentMode: ":=", view: {} });
    const pending = session.handle({ type: "commit", document: edited, window });
    expect(pending instanceof Promise).toBe(true);
    const result = await pending;
    expect(result.html).toContain(">5<");
    // Still no plugin loading for users, and the Shelf stays on for later edits.
    const { systemContext } = createRixCelEvaluationState();
    for (const capability of RIXCEL_WITHHELD_CAPABILITIES) expect(systemContext.has(capability)).toBe(false);
    expect(systemContext.has("shelf")).toBe(true);
    const more = appendRixCelEvent(edited, { type: "slot:set", index: [2, 1], source: "grid[1,2] * 2", assignmentMode: ":=", view: {} });
    expect((await session.handle({ type: "commit", document: more, window })).html).toContain(">10<");
});
