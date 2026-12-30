import { afterEach, describe, expect, it, vi } from "vitest";
import { PERSONAL, PERSONAL_TRANSLATIONS, fillPlaceholders, getPersonalCopy, resolvePersonalCopy } from "@/config/personal";
import { getWishDeck } from "@/config/wishTemplates";
import { getHighlySpecificLetter } from "@/features/core/store/SuperPersonalizedLogic";
import { translations } from "@/i18n";
import { useBirthdayStore } from "@/features/core/store/useBirthdayStore";

const allText = () => [
    JSON.stringify(getPersonalCopy("Vedu", "Santhosh")),
    ...Object.values(PERSONAL_TRANSLATIONS).map((text) => fillPlaceholders(text, "Vedu", "Santhosh")),
    ...getWishDeck("cousin", "Vedu", "Santhosh").map((wish) => wish.text),
    getHighlySpecificLetter("Vedu", "cousin", "male", [], "en", "Santhosh"),
].join("\n");

describe("Vedu's surprise", () => {
    afterEach(() => {
        window.history.replaceState({}, "", "/");
        vi.resetModules();
    });

    it("is for Vedu, from cousin Santhosh, by default", () => {
        expect(useBirthdayStore.getState().config).toMatchObject({
            name: "Vedu", senderName: "Santhosh", relationship: "cousin", gender: "male", favoriteColor: PERSONAL.themeColor,
        });
    });

    it("fills in every name and never uses the wrong one", () => {
        expect(allText()).not.toMatch(/\{\w+\}|\[Your Name\]|undefined/);
        expect(allText()).not.toMatch(/nave/i);
    });

    it("has no romantic wording", () => {
        expect(allText()).not.toMatch(/my love|soulmate|darling|sweetheart|romantic|forever yours|yours forever|girlfriend|boyfriend|beloved|kiss|💕|💖|💍|🌹|💘/i);
    });

    it("only replaces interface text that exists", () => {
        for (const key of Object.keys(PERSONAL_TRANSLATIONS)) {
            const [section, name] = key.split(".");
            expect((translations.en as unknown as Record<string, Record<string, string>>)[section]?.[name], key).toBeTypeOf("string");
        }
    });

    it("is used for cousins in English only", () => {
        expect(resolvePersonalCopy({ relationship: "cousin" })).not.toBeNull();
        expect(resolvePersonalCopy({ relationship: "cousin", language: "fr" })).toBeNull();
        expect(resolvePersonalCopy({ relationship: "friend" })).toBeNull();
    });

    it("cannot be turned into the romantic version by a link", async () => {
        window.history.replaceState({}, "", "/?rel=partner");
        vi.resetModules();
        const store = await import("@/features/core/store/useBirthdayStore");
        expect(store.useBirthdayStore.getState().config.relationship).toBe("cousin");
    });
});
