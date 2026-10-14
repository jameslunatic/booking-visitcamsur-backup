export type FaqItem = {
    id: string;
    question: string;
    answer: string[];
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

export const faqTopics: FaqTopic[] = [
    {
        id: 'planning',
        title: 'Planning your trip',
        items: [
            {
                id: 'best-months',
                question: 'What are the best months to visit Camarines Sur?',
                answer: [
                    'March to May is generally the driest period and the best time for calm seas in Caramoan and Siruma. Choose clear afternoons for Tinawagan’s sunset tour; forest trails and rocks can be slippery after rain. CWC, Villa Del Rey, Pili Grove and the Pickleball Club welcome guests year-round. Early morning or evening golf avoids midday heat. Island routes depend on tides and sea conditions; follow the boatman’s safety advice.',
                ],
            },
            {
                id: 'pili-from-naga',
                question: 'How do I get to Pili from Naga City?',
                answer: [
                    'Travel from Naga City to Pili. CWC and Villa Del Rey are at the Provincial Capitol Complex, Barangay Cadlan, Pili, Camarines Sur, with the Provincial Capitol as a landmark. Naga Airport is also in Pili. Free Naga Airport pick-up and Naga City shuttle are included in Villa Del Rey’s Ultimate One-Night and Three-Day packages; confirm transfer inclusions for your chosen stay. Pili Grove and the Pickleball Club are minutes from CWC.',
                    'Every VisitCamSur day tour starts and ends at the Villa Del Rey lobby. Departure times vary by destination. Villa Del Rey is the recommended Pili base for these day trips.',
                ],
            },
            {
                id: 'what-to-bring',
                question: 'What should I bring?',
                answer: [
                    'For water activities, bring swimwear, a towel, sunscreen and a change of clothes. For island trips, add aqua shoes, a dry bag, reef-safe sunscreen and cash in small bills. Wear the life jacket provided and leave no trash behind.',
                    'For treks, choose suitable rubber or trekking shoes and follow the destination-specific packing and health advice. Register at jump-off points where required. For Tinawagan, bring a jacket for the evening. Confirm rates, availability, age restrictions and any unpublished policies with the team before booking.',
                ],
            },
        ],
    },
    {
        id: 'sports',
        title: 'Sports & recreation',
        items: [
            {
                id: 'cwc-activities',
                question: 'What activities are available at CWC?',
                answer: [
                    'CWC is the Philippines’ largest cable wake park, spread over 6 hectares in Pili. Its cable system, obstacles, jumps and rails attract wakeboarders and wakeskaters; beginners can learn too.',
                    'Non-riders can swim, ride ATVs, skate, bike, enjoy a massage or dine. Facilities include the cable park, swimming pool, ATV Adventure Trail (Fun, Snake and Enduro trails), skate park, bike track, children’s playground, outdoor basketball court, CWC Clubhouse restaurant and Zeach Bar.',
                    'Pool day rates: ₱150 per adult and ₱130 per child. Massage: ₱250 lakeside or ₱550 room service. Ask the team to confirm ATV trail prices and minimum ages.',
                ],
            },
            {
                id: 'wakeboarding-cost',
                question: 'How much does wakeboarding cost at CWC?',
                answer: [
                    'Whole-day wakeboarding is ₱1,250, from 8:00 AM to 6:00 PM.',
                    'Memberships, excluding gear: 1 week ₱6,000; 2 weeks ₱8,000; 1 month ₱15,000; 3 months ₱30,000; 6 months ₱40,000; 1 year ₱50,000. Memberships are non-transferable and non-refundable.',
                    'Life vest and helmet rental requires a ₱500 deposit and an ID. Bring swimwear, a towel, sunscreen and a change of clothes. Hourly and half-day wake rates and gear rental rates still need confirmation.',
                    'Related stays and tours include Wakecation Getaway, The Luxe Wakecation, Cabin Fairways Escape, The Signature Grove Escape, CamSur Splash & Swing Getaway, Winter Weekly and Monthly packages, Cascade & Glide and The Hidden Falls Adventure.',
                ],
            },
            {
                id: 'pili-grove-golf',
                question: 'What about golf at Pili Grove?',
                answer: [
                    'Pili Grove is a 9-hole executive course in Pili with views of Mt. Isarog, a driving range, professional coaching, club rentals and Birdies Bar. It welcomes beginners and experienced players, with 9- or 18-hole play and night sessions.',
                    'Open 6:00 AM–9:00 PM. Green fee is ₱650 per hour from 6:00 AM–5:29 PM and ₱750 per hour from 5:30 PM–9:00 PM, for 9 or 18 holes. Driving range ₱200/hour; pro coaching ₱650/hour; tee girl ₱50/hour; club rental ₱300/hour for a maximum of 2 players.',
                    'All Villa Del Rey stay packages include golf; Splash & Swing includes 2 driving-range hours per day. Unused package golf hours cannot be carried over. Confirm the exact barangay, dress code and whether tee times require a reservation.',
                ],
            },
            {
                id: 'pickleball',
                question: 'Is there pickleball in CamSur?',
                answer: [
                    'CamSur Pickleball Club welcomes all ages and skill levels in Pili, minutes from CWC and Pili Grove. You can book courts, join open play, enter tournaments and rent equipment.',
                    'Courts are open 6:00 AM–10:00 PM. Book court time at pickleball.camsur.com. All Villa Del Rey stay packages include 2 hours of court time per day. Wear court shoes and follow the posted court rules.',
                    'Confirm hourly rates, equipment rental fees, court count, whether courts are covered or indoors, and the exact barangay before your visit.',
                ],
            },
        ],
    },
    {
        id: 'stays',
        title: 'Stays & packages',
        items: [
            {
                id: 'villa-rooms',
                question: 'What types of rooms are available at Villa Del Rey?',
                answer: [
                    'Villa Del Rey is the resort at CWC and a convenient home base for CamSur trips. Choose from Cabana, Dwell, Cabin and Villa:',
                    'Cabana: 19 sqm, queen or twin beds and a 50-inch smart TV.',
                    'Dwell: queen or twin beds.',
                    'Cabin: queen or twin beds.',
                    'Villa: 54 sqm, king and queen bedrooms, private mini pool, Nespresso and mini fridge.',
                    'All rooms include air conditioning, free WiFi, hot and cold shower, toiletries and towels. The main pool is near the front desk, with CWC’s cable park, skate park, bike track, playground and basketball court nearby. Guests can swim, wakeboard, golf, play pickleball or join day tours from the lobby.',
                    'Check-in and check-out times, extra-person fees, pet and smoking rules, and stay cancellation policies are not published in the supplied information. Confirm these with the team before booking.',
                ],
            },
            {
                id: 'villa-packages',
                question: 'What packages does Villa Del Rey offer?',
                answer: [
                    'Wakecation Getaway ₱6,500; The Luxe Wakecation ₱7,500; Cabin Fairways Escape ₱8,500; The Signature Grove Escape ₱19,500; CamSur Splash & Swing Getaway ₱1,999. Winter packages start from US$275.',
                    'For beach stays, Gota Village Resort offers Small Cabanas at ₱3,750 per night and Medium Cabanas at ₱4,250 per night. Hunongan Cove accommodation is included in the Caramoan Islands: Sun & Sea Adventure package. The Ultimate Gota Escape is another related package. Confirm current rates and availability before booking.',
                ],
            },
            {
                id: 'package-inclusions',
                question: 'What is included in the packages?',
                answer: [
                    'Villa Del Rey stay packages bundle the room with breakfast, unlimited wakeboarding, golf at Pili Grove, pickleball court time and transfers. Breakfast covers 2 guests, or 4 in a Villa. Package wakeboarding covers up to 2 guests; pickleball includes 2 court hours per day. Unused golf hours cannot be carried over.',
                    'The Ultimate One-Night and Three-Day packages specifically include free Naga Airport pick-up and a free shuttle to Naga City. Confirm the inclusions of your selected package rather than assuming every transfer or activity is included.',
                ],
            },
        ],
    },
    {
        id: 'beaches',
        title: 'Beaches & islands',
        items: [
            {
                id: 'caramoan',
                question: 'What is Caramoan Islands known for?',
                answer: [
                    'Caramoan, on the eastern tip of Camarines Sur, is known for limestone cliffs, white-sand coves, sandbars and lagoons, and as a filming location for the international Survivor series. Gota Village Resort and neighbouring Hunongan Cove offer beach stays.',
                    'Explore Gota Beach, Hunongan Cove, Matukad, Lahos, Sabitang Laya, Cotivas, Cagbalinad and Pitogo islands, Tayak Lake and the sandbar. Activities include island hopping, swimming, snorkeling, stand-up paddle boarding, cliff jumping, deep-water soloing, caving, river tubing and photography.',
                    'Caramoan Islands: Sun & Sea Adventure is 3 days and 2 nights, with island hopping on days 1 and 2 and caving and river tubing on day 3. Rates range from ₱8,655 per person for 10 guests to ₱22,675 per person for 2 guests.',
                    'Bring swimwear, aqua shoes, a dry bag, reef-safe sunscreen and small-bill cash. Wear the provided life jacket, follow the boatman’s call on sea conditions and leave no trash. Confirm independent environmental/island fees, filming closure dates and the package’s complete terms before booking.',
                ],
            },
            {
                id: 'caramoan-getting-there',
                question: 'How do I get to Caramoan?',
                answer: [
                    'The Sun & Sea Adventure package departs CWC at 7:00 AM and reaches Hunongan Cove around 10:30 AM.',
                    'Independent bus estimates from an outside source dated September 2026: Naga Central Bus Terminal to Caramoan takes 4–5 hours at ₱270–₱350; direct Manila buses take 11–14 hours at ₱1,000–₱1,300. Confirm current schedules and fares with the operator.',
                    'March to May offers the calmest seas. Routes are tide-dependent; an outside source reports that long open-water routes are often cancelled from June to October. Confirm conditions before travelling. Gota Village Resort’s exact barangay also needs confirmation.',
                ],
            },
            {
                id: 'siruma',
                question: 'What is the Siruma experience like?',
                answer: [
                    'Nami Beach in Barangay Salvacion, Siruma, covers 9 hectares, with a 500-metre white-sand shoreline, coconut trees and a sandbar visible at low tide. Nearby Daldagon Peak in San Ramon offers rolling-hill and coastline views; sunsets are a highlight.',
                    'The Ultimate Siruma Experience is a 1-day tour at ₱4,173.33–₱6,620 per person. Activities include island hopping, snorkeling, stand-up paddle boarding, ATV riding at Daldagon Peak, picnic lunch and photography. Free-diving and scuba are optional; request them in advance and note that equipment fees may apply.',
                    'Depart Villa Del Rey at 7:45 AM and reach Nami Beach at 10:15 AM, about 2.5 hours by road. Visit March–May for calm seas. Bring swimwear, extra clothes and sun protection; wear beachwear with slippers, rubber shoes or trekking shoes. Villa Del Rey is the recommended base.',
                ],
            },
        ],
    },
    {
        id: 'nature',
        title: 'Nature & hiking',
        items: [
            {
                id: 'consocep',
                question: 'What can I do at Consocep Nature Park?',
                answer: [
                    'Consocep’s highland forest trails on Mt. Isarog lead to waterfalls and viewpoints. The itinerary continues to CamSur Bamboo Farm’s multi-use trail for ATV or mountain biking, then to Ocampo Deer Farm, open since 1996, for up-close deer feeding.',
                    'Enjoy waterfall hopping, short treks, swimming, optional rappelling, ATV riding, mountain biking, trail running, deer feeding, picnics and photography. Highland Haven Adventure is available as a 1-day ATV tour (₱3,860–₱5,640 per person) or Mountain Bike tour (₱2,576.67–₱4,690 per person).',
                    'Depart Villa Del Rey at 7:45 AM and reach the jump-off around 9:00 AM, about 1 hour 15 minutes by road. The Deer Farm is in Barangay Sta. Cruz, Ocampo. Consocep’s municipality needs confirmation because the source lists both Tigaon and Ocampo.',
                    'March–May is recommended; rocks and trails are slippery after rain. Wear sportswear and rubber or trekking shoes; bring swimwear and extra clothes. Request rappelling ahead. Not recommended for pregnant guests or guests with serious medical conditions. Villa Del Rey is the recommended base.',
                ],
            },
            {
                id: 'falls-compare',
                question: 'How do Herodes and Bulanogan Falls tours compare?',
                answer: [
                    'HERODES FALLS — Barangay Bagamelon, Libmanan. A secluded waterfall and natural pool reached by a 45-minute jungle trek, rated moderate at 5.5–6/10. Trek, swim, photograph the falls and enjoy a picnic lunch. The Hidden Falls Adventure is a 1-day tour at ₱2,315–₱4,045 per person, ending with wakeboarding and a lakeside massage at CWC. Depart Villa Del Rey 9:15 AM; jump-off 10:30 AM; trek 10:45–11:30 AM. Best March–May. Bring swimwear, extra clothes, sunscreen and a towel; register at the jump-off. Not recommended for pregnant guests or those with high blood pressure, epilepsy, heart disease or asthma.',
                    'BULAN-OGAN FALLS — Barangay Agosais, Lagonoy. Forest cascades and a cool pool reached by a 30-minute habal-habal motorcycle ride, then a 1-hour trek rated 5–6/10. Cascade & Glide combines the ride, trek, swimming, sightseeing and picnic lunch with late-afternoon wakeboarding at CWC. The 1-day tour costs ₱2,823.33–₱5,270 per person; motorcycle ride and wake gear rental are included. Depart Villa Del Rey 7:45 AM; arrive Lagonoy 9:00 AM. Best March–May. Bring swimwear and extra clothes. Not recommended for pregnant guests or guests with serious medical conditions. Villa Del Rey is the recommended base for both tours.',
                ],
            },
            {
                id: 'macad-peak',
                question: 'What about Macad Peak & Balanga Hill?',
                answer: [
                    'Macad Peak rises above Barangay Macad, Pasacao, on CamSur’s western coast. A 3-hour climb through rolling hills reaches the summit for wide views and lunch, followed by a traverse descent. This is the hardest VisitCamSur day tour and is recommended for intermediate hikers. Published difficulty ratings conflict (7–8/10 versus 8–9/10), so confirm the exact rating and suitability with the team.',
                    'Hill & Thrill Escape (Trekking): ₱2,423.33–₱4,870 per person. Hill & Thrill Escape (ATV Ride): ₱4,223.33–₱6,670 per person. Both are 1-day tours. The ATV version replaces the last stretch with a ride back to the barangay proper; the Trekking version does not include an ATV ride.',
                    'Depart Villa Del Rey 7:00 AM; jump-off 8:30 AM; hike begins 9:00 AM; summit around noon. Best March–May; start early to avoid heat. Wear hiking clothes and hiking shoes; bring a backpack, gloves, hat, shades and complete hiking gear. Register at the jump-off. Not recommended for pregnant guests or guests with serious medical conditions. Villa Del Rey is the recommended base.',
                ],
            },
            {
                id: 'family-tour',
                question: 'Is there a family-friendly tour?',
                answer: [
                    'The Golden Hour Getaway at Tinawagan Hills, Lourdes Old, Baao, is the gentlest VisitCamSur tour and the only one tagged family friendly. A short, easy trek leads to a 360-degree viewpoint for sunset, hilltop dinner, stargazing, photoshoots and a picnic dinner—suited to families and couples.',
                    'This afternoon tour costs ₱1,556.67–₱2,870 per person. Depart Villa Del Rey 3:30 PM; arrive 4:45 PM; dinner 6:30 PM; return leaves 7:30 PM. Visit on a clear March–May afternoon.',
                    'Wear comfortable clothes with slippers or rubber shoes. Bring a jacket, shades and sun protection. Not recommended for guests with serious medical conditions. Villa Del Rey is the recommended base.',
                ],
            },
        ],
    },
];

export const homeFaqIds = ['best-months', 'cwc-activities', 'package-inclusions', 'caramoan', 'family-tour'];

export const homeFaqs: FaqItem[] = homeFaqIds
    .map((id) => faqTopics.flatMap((topic) => topic.items).find((item) => item.id === id))
    .filter((item): item is FaqItem => Boolean(item));
