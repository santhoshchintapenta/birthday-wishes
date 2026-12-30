import { normalizeLanguage } from "@/i18n/languageUtils";

/**
 * ─────────────────────────────────────────────────────────────
 *  THE ONE FILE TO EDIT TO PERSONALIZE THIS BIRTHDAY SURPRISE
 * ─────────────────────────────────────────────────────────────
 * Change the names, colour, wishes and messages here and the whole site follows.
 * `{name}` and `{sender}` are filled in automatically, and *stars* highlight words in the intro.
 *
 * The browser tab text shown before the app loads, and the link preview text, live in index.html
 * and public/site.webmanifest. Change the name there as well.
 */
export const PERSONAL = {
    recipientName: "Vedu",
    senderName: "Santhosh",
    relationship: "cousin",
    gender: "male",
    /** Main accent colour (pastel purple). The rest of the pastel palette is built around it. */
    themeColor: "#B9A5FF",
    /** The original project can send anonymous visit counts to its author. Off for this private gift. */
    sendUsageStats: false,
} as const;

/** Photos in the memories section, in order. The files are in public/photos; captions are in `photoCaptions` below. */
export const PERSONAL_PHOTOS = [
    "/photos/memory-1.jpg",
    "/photos/memory-2.jpg",
    "/photos/memory-3.jpg",
    "/photos/memory-4.jpg",
    "/photos/memory-5.jpg",
];

/** The cards in the swipeable wish deck. */
export const PERSONAL_WISHES = [
    { icon: "🎂", tone: "playful", text: "Happy Birthday, {name}!" },
    { icon: "❤️", tone: "sincere", text: "Happiest Birthday, Bro!" },
    { icon: "🏆", tone: "sincere", text: "Happy Birthday to the best cousin ever!" },
    { icon: "🤜🤛", tone: "sincere", text: "More than a cousin, you're a brother for life." },
    { icon: "🌟", tone: "sincere", text: "Wishing you endless happiness, success and laughter." },
    { icon: "🌠", tone: "poetic", text: "May all your dreams come true." },
    { icon: "😎", tone: "playful", text: "Keep smiling, keep shining and keep enjoying life." },
    { icon: "😂", tone: "silly", text: "Thanks for all the crazy memories and unforgettable moments." },
    { icon: "🚀", tone: "playful", text: "Here's to more adventures, fun and memories together." },
    { icon: "🎈", tone: "playful", text: "Today is your day, {name}! Enjoy every second." },
    { icon: "🔥", tone: "playful", text: "Stay awesome, bro!" },
    { icon: "💌", tone: "sincere", text: "Lots of love from your cousin, {sender}. ❤️" },
] as const;

/** The envelope letter. A blank line starts a new paragraph. */
export const PERSONAL_LETTER = `Hey {name},

Happiest Birthday, Bro! ❤️

I could have sent a normal text, but the best cousin ever deserves a whole website. (Yes, you're allowed to show off about it.) 😂

Thanks for all the crazy memories and unforgettable moments. You're more than a cousin, you're a brother for life, and I hope you know how much that means to me.

I wish you endless happiness, success and laughter. May all your dreams come true, and may I be there to cheer the loudest when they do.

Keep smiling, keep shining and keep enjoying life!

Your cousin,
{sender}`;

/** Text for each scene, used when the site is in English and the relationship is "cousin". */
const PERSONAL_COPY = {
    siteTitle: "Happy Birthday {name}! 🎂",
    siteDescription: "Hey {name}! {sender} made you a little birthday surprise, with a 3D cake to cut, balloons to pop, fireworks and a letter from your cousin.",
    sharePreviewTitle: "Hey {name}! I've got a little surprise for you 🎁",
    signature: "Your cousin, {sender}.",

    storyLines: [
        "Hey *{name}*! I've got a little surprise for you. 🎁",
        "Today is a very *important day*. National holiday level important. 😎",
        "It's the birthday of the *best cousin ever*! 🎂",
        "I was going to send a normal message like a normal person...",
        "But for you, bro? *Go big or go home*! 🚀",
    ],
    postChatLines: [
        "Because you're *more than a cousin*...",
        "You're a *brother for life*. ❤️",
        "Thanks for all the *crazy memories* and *unforgettable moments*!",
        "Okay, enough emotions. *Let's celebrate*! 🎉",
    ],
    /** How long the letter stays open in the intro, in ms: long enough to be typed out and read. */
    introLetterDuration: 45000,
    specialMessageTitle: "Hey {name},",
    specialMessage: "Today is your day! Enjoy every second.",
    finalLines: [
        "Happy Birthday, *{name}*! 🎂",
        "Wishing you endless *happiness, success and laughter*.",
        "Here's to more *adventures, fun and memories* together. 🚀",
        "Stay *awesome*, bro! 🔥",
    ],
    heartMessage: "Happiest Birthday, Bro! ❤️",

    chatMessage: "Wait, a boring text for the best cousin ever? No way, bro! I made you something better 🎁🔥",

    megaSurprise: "Let's gooo! Happy Birthday, bro! 🎉",
    cakeMessage: "Come on bro, make a wish and cut the cake!",
    cakeQuotes: [
        "Let's gooo! Happy Birthday, bro! 🎉",
        "May all your dreams come true. 🌠",
        "Keep smiling, keep shining and keep enjoying life.",
        "Stay awesome, bro! 🔥",
        "Now the biggest slice goes to {name}!",
    ],

    balloonWords: ["Best", "cousin", "ever,", "bro!"],

    photoCaptions: [
        "Same outfit, same swag 😎",
        "That million-dollar smile 😁",
        "Best seat in the car 🚗",
        "Family makes every day special ❤️",
        "Here's to more memories together 🚀",
    ],
    noPhotosText: "No embarrassing cousin photos here... yet. 😂 Here's to more adventures, fun and memories together!",
    noPhotosBadge: "More memories loading... ✨",
    videoSubtitle: "Every great cousin duo deserves its own movie.",
    noVideosTitle: "Our Best Scenes Are Still Coming 🎬",
    noVideosText: "Crazy moments, bad jokes and nonstop laughter. The next episode of our adventures is going to be a blockbuster, bro! 🍿",
    noVideosBadge: "To be continued... 🎬",

    letterTeaser: "Psst {name}, you've got mail! 💌",
    letterTitle: "A Letter for My Bro",
    letterFooter: "Stay awesome, bro! 🔥",

    quiz: [
        {
            q: "Who is the most legendary person celebrating a birthday today?",
            options: ["Albert Einstein", "Some celebrity", "{name}", "A penguin"],
            correct: 2,
            reason: "Obviously! It's {name}, and no one else comes close.",
        },
        {
            q: "What is {name}'s vibe today?",
            options: ["Sleepy", "Bored", "Unstoppable & legendary 🔥", "Too grown-up for cake"],
            correct: 2,
            reason: "It's birthday mode, bro! Legend level: maximum.",
        },
        {
            q: "Who sent you this birthday surprise?",
            options: ["A very talented cat", "{sender}, your favourite cousin 😎", "An alien", "The neighbours"],
            correct: 1,
            reason: "Correct answer: {sender}. More than a cousin, a brother for life!",
        },
        {
            q: "What is {name}'s only job today?",
            options: ["Homework", "Washing the dishes", "Being serious", "Enjoying every second 🎉"],
            correct: 3,
            reason: "Today is your day, {name}! Enjoy every second.",
        },
    ],

    wishDeckTitle: "Wishes for {name} ✨",
    wishDeckLabel: "Write your own birthday wish",
    wishSentTitle: "Wish Locked In!",
    wishSentText: "The universe has been notified, bro. Now go make it happen ✨",

    heartTree: [
        "Happy Birthday to the best cousin ever! 🏆",
        "More than a cousin, you're a brother for life. ❤️",
        "Thanks for all the crazy memories and unforgettable moments. 😂",
        "Family gave me a cousin. Life made him my brother. 🤜🤛",
        "Wishing you endless happiness, success and laughter. 🌟",
        "Whatever happens, I've always got your back. 💪",
        "May all your dreams come true. 🌠",
        "Everything is more fun when you're around, bro. 🎉",
        "Keep smiling, keep shining and keep enjoying life. 😎",
        "Here's to more adventures, fun and memories together. 🚀",
        "Growing up is optional. Celebrating is not! 🎈",
        "Stay awesome, bro! 🔥",
    ],

    bigWishes: [
        { emoji: "🌟", wish: "Wishing you endless happiness, success and laughter." },
        { emoji: "🌠", wish: "May all your dreams come true." },
        { emoji: "🤝", wish: "More than a cousin, you're a brother for life." },
        { emoji: "🚀", wish: "Here's to more adventures, fun and memories together." },
    ],

    endingMessage: "No matter how much we grow up, the memories we make together will always be special.",
    endingWish: "Happy Birthday, {name}! ❤️",
    footerNote: "Made with love, just for {name} 🎈",

    shareTitle: "Share {name}'s Surprise ✨",
    shareSubtitle: "Send the birthday fun to the rest of the family",
    shareText: "🎂 It's {name}'s birthday! Come join the celebration 🎉",
    shareButton: "Share the Fun ✨",
};

export type PersonalCopy = typeof PERSONAL_COPY;

/** Replaces the shared interface text from src/i18n/locales/en.ts. Keys are the same as there. */
export const PERSONAL_TRANSLATIONS: Record<string, string> = {
    "common.preparingSurprise": "Getting your surprise ready, bro...",
    "common.unlockMagic": "Unlock Your Surprise",
    "splash.specialSurpriseAwaits": "Hey {name}! I've got a little surprise for you.",
    "splash.madeWithLove": "From your cousin, {sender}",
    "splash.tapAnywhereToBegin": "🎈 Tap to start the party 🎈",
    "intro.thisIsForYou": "This one's for you, bro...",
    "cake.selectTitle": "Pick Your Cake, {name}!",
    "cake.selectSubtitle": "Come on bro, make a wish and cut the cake!",
    "cake.startCutting": "I Want This One!",
    "cake.makeAWishAndBlow": "Make a wish & blow the candles, bro!",
    "cake.wishSentToStars": "Wish sent to the stars! 🌠",
    "cake.waitForCut": "No telling, or it won't come true...",
    "cake.prepareToCut": "Get ready, {name}...",
    "memories.title": "OUR MEMORIES 📸",
    "memories.subtitle": "Crazy memories and unforgettable moments",
    "chat.heyGeneral": "Yo {sender}! 👋",
    "chat.specialSurpriseMsg": "Do you even know what day it is today?! 👀🎂",
    "chat.moreMagicalSurprise": "Because a brother for life deserves more than just a text...",
    "gift.title": "🎁 Secret Gift for {name}",
    "gift.description": "There's one more surprise hiding in here, bro. Tap to open it. No shaking the box!",
    "gift.yourCode": "Your legend code:",
    "gift.partyTitle": "Let's gooo! 🎉",
    "gift.partyDescription": "Drumroll please... your gift is almost ready, {name}!",
    "gift.music": "Music: loud",
    "gift.crowd": "Crowd: cheering",
    "gift.mystery": "Gift: loading",
    "gift.partyMood": "Party mode: ON",
    "gift.revealTitle": "Best Cousin Ever!",
    "gift.revealDescription": "This code officially certifies {name} as the best cousin ever. Cash value: zero. Bragging rights: unlimited. 😂",
    "gift.close": "Thanks, Bro!",
};

export const fillPlaceholders = (text: string, name?: string, sender?: string): string =>
    text
        .replace(/\{name\}/g, name?.trim() || "bro")
        .replace(/\{sender\}/g, sender?.trim() || PERSONAL.senderName);

const fillDeep = <T,>(value: T, name?: string, sender?: string): T => {
    if (typeof value === "string") return fillPlaceholders(value, name, sender) as T;
    if (Array.isArray(value)) return value.map((item) => fillDeep(item, name, sender)) as T;
    if (value && typeof value === "object") {
        return Object.fromEntries(
            Object.entries(value).map(([key, item]) => [key, fillDeep(item, name, sender)])
        ) as T;
    }
    return value;
};

export const getPersonalCopy = (name?: string, sender?: string): PersonalCopy =>
    fillDeep(PERSONAL_COPY, name, sender);

/** The personal copy for a celebration, or null when it is for another relationship or language. */
export const resolvePersonalCopy = (config: {
    name?: string;
    senderName?: string;
    relationship?: string;
    language?: string;
}): PersonalCopy | null =>
    config.relationship === PERSONAL.relationship && normalizeLanguage(config.language) === "en"
        ? getPersonalCopy(config.name, config.senderName)
        : null;
