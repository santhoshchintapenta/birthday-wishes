import { useMemo } from "react";
import { resolvePersonalCopy, type PersonalCopy } from "@/config/personal";
import { useBirthdayStore } from "@/features/core/store/useBirthdayStore";

/** The personal text from src/config/personal.ts, or null for other relationships and languages. */
export const usePersonalCopy = (): PersonalCopy | null => {
    const { name, senderName, relationship, language } = useBirthdayStore((state) => state.config);
    return useMemo(
        () => resolvePersonalCopy({ name, senderName, relationship, language }),
        [name, senderName, relationship, language]
    );
};
