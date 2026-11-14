import { isLocale, type Locale } from '@/utils/i18n';
import deFaq from './faq-i18n/de.json';
import frFaq from './faq-i18n/fr.json';
import jaFaq from './faq-i18n/ja.json';
import koFaq from './faq-i18n/ko.json';
import zhFaq from './faq-i18n/zh.json';
import faqData from './faqs.json';

export type FaqBlock =
    | {
          type: 'paragraph';
          text: string;
      }
    | {
          type: 'list';
          items: string[];
      };

export type FaqItem = {
    id: string;
    question: string;
    answer: FaqBlock[];
};

export type FaqTopic = {
    id: string;
    title: string;
    items: FaqItem[];
};

export type FaqTextPart = {
    text: string;
    emphasis: boolean;
};

const faqHighlights = [
    'Consocep Nature Park',
    'CamSur Pickleball Club',
    'Caramoan Islands',
    'Gota Village Resort',
    'Bulanogan Falls',
    'BULAN-OGAN FALLS',
    'HERODES FALLS',
    'Tinawagan Hills',
    'Villa Del Rey',
    'Macad Peak',
    'Balanga Hill',
    'Pili Grove',
    'Naga City',
    'Camarines Sur',
    'Hunongan Cove',
    'Nami Beach',
    'Consocep',
    'Caramoan',
    'Siruma',
    'Herodes',
    'CamSur',
    'CWC',
].sort((left, right) => right.length - left.length);

const faqHighlightSource = `\\b(${faqHighlights.map((name) => name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})\\b`;

export function emphasizeFaqText(value: string): FaqTextPart[] {
    const parts: FaqTextPart[] = [];
    let lastIndex = 0;

    for (const match of value.matchAll(new RegExp(faqHighlightSource, 'g'))) {
        const index = match.index ?? 0;
        if (index > lastIndex) {
            parts.push({ text: value.slice(lastIndex, index), emphasis: false });
        }
        parts.push({ text: match[0], emphasis: true });
        lastIndex = index + match[0].length;
    }

    if (lastIndex < value.length) {
        parts.push({ text: value.slice(lastIndex), emphasis: false });
    }

    return parts;
}

export function faqAnswerText(answer: FaqBlock[]): string {
    return answer
        .map((block) => (block.type === 'paragraph' ? block.text : block.items.join(' ')))
        .join(' ');
}

export const faqTopics = faqData.topics as FaqTopic[];

export const homeFaqIds = ['best-months', 'cwc-activities', 'package-inclusions', 'caramoan', 'family-tour'];

type FaqCopy = {
    topics: Record<string, string>;
    items: Record<string, { question: string; answer: FaqBlock[] }>;
};

const faqCopies: Record<Exclude<Locale, 'en'>, FaqCopy> = {
    de: deFaq as FaqCopy,
    fr: frFaq as FaqCopy,
    ja: jaFaq as FaqCopy,
    ko: koFaq as FaqCopy,
    zh: zhFaq as FaqCopy,
};

function localizeTopics(current: Locale): FaqTopic[] {
    if (current === 'en') return faqTopics;

    const copy = faqCopies[current];

    return faqTopics.map((topic) => ({
        id: topic.id,
        title: copy.topics[topic.id] || topic.title,
        items: topic.items.map((item) => {
            const translated = copy.items[item.id];
            if (!translated?.question || !translated.answer?.length) return item;

            return {
                id: item.id,
                question: translated.question,
                answer: translated.answer,
            };
        }),
    }));
}

export function topicsForLocale(current: unknown): FaqTopic[] {
    return localizeTopics(isLocale(current) ? current : 'en');
}

export function homeFaqsForLocale(current: unknown): FaqItem[] {
    const items = topicsForLocale(current).flatMap((topic) => topic.items);

    return homeFaqIds
        .map((id) => items.find((item) => item.id === id))
        .filter((item): item is FaqItem => Boolean(item));
}
