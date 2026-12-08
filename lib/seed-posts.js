export const seedPosts = [
  {
    slug: "building-stefie-realtime-translation",
    title: "Building Stefie: Realtime Translation for Live Conferences",
    excerpt:
      "How we stream speech in one language and speak it back in another — with under two seconds of delay.",
    date: "2026-03-14",
    tags: ["AI", "Python", "WebSockets"],
    readMinutes: 6,
    cover: "/images/project3.png",
    content: `## The problem with "record, upload, wait"

Conference translation used to be a batch job: capture audio, upload it, wait for a transcript, then translate. Fine for minutes. Useless for a live room where the speaker never stops talking.

Stefie treats translation as a stream. Audio flows in, partial transcripts flow out, and the translation layer re-renders as context arrives. The audience reads a living caption line instead of waiting for paragraphs.

![Stefie live translation concept](/images/devices.png)

## The pipeline

The whole system is four stages with strict latency budgets:

- **Capture** — browser grabs mic audio in 100ms chunks over WebSockets. Small chunks keep the pipeline fed without choking the socket.
- **Transcribe** — a streaming speech model returns partial hypotheses plus stable, confirmed segments.
- **Translate** — confirmed segments go to translation immediately; partials get translated speculatively and re-rendered.
- **Render** — the client reconciles speculative text with confirmed text, so the line settles instead of flickering.

> The trick isn't any single model. It's the reconciliation: knowing which words are safe to show and which might still change.

## What broke in production

Our first version translated every partial hypothesis and pushed it to the room. The captions jittered so badly that readers preferred no captions at all.

The fix was a two-tier display: speculative text renders dimmed and italic, confirmed text renders solid. Readers instinctively trust the solid words and tolerate the dim ones. Latency stayed the same — perceived stability doubled.

## Latency budget (end to end)

| Stage | Budget |
|---|---|
| Capture + socket | 150ms |
| Partial transcript | 600ms |
| Translation | 400ms |
| Render + reconcile | 100ms |
| **Total to first words** | **~1.25s** |

## Takeaways

1. Stream everything; never batch what a human is waiting on.
2. Show uncertainty honestly (dim the guesses) instead of hiding it.
3. Measure the full path, not the model in isolation — the socket and the render loop are part of your latency.

Stefie now runs live conference rooms, and the same streaming pattern powers the voice work in Oled Studio.`,
  },
  {
    slug: "nigerian-accented-voice-synthesis",
    title: "Why We Built a Nigerian-Accented Voice Engine",
    excerpt:
      "Most TTS sounds American or British. Oled Studio speaks like home — here's how accented synthesis works.",
    date: "2026-01-22",
    tags: ["AI", "Audio", "Python"],
    readMinutes: 5,
    cover: "/images/devices.png",
    content: `## The accent gap

Play any leading text-to-speech voice and ask it to read a Nigerian name or a pidgin sentence. It stumbles — wrong stress, wrong rhythm, sometimes the wrong vowels entirely. The models were trained overwhelmingly on American and British speech.

Oled Studio exists to close that gap: natural, realtime voice synthesis that sounds Nigerian because it learned from Nigerian speech.

## How accented synthesis works

A modern voice model separates two things:

- **What is said** — phonemes, the content of the speech.
- **How it is said** — prosody: pitch curves, rhythm, stress, vowel color.

Accent lives almost entirely in the second bucket. So instead of training a voice from scratch, we fine-tune the prosody head on accented data while keeping the content machinery intact. A little accented data goes a long way when the base model already speaks fluently.

## Realtime matters

![Oled Studio realtime voice concept](/images/exp3.png)

Batch TTS renders a whole file, then plays it. For conversation — voice assistants, live narration, interactive stories — you need the first sound in under half a second.

Oled streams audio in small frames while the rest of the sentence is still rendering. The player starts almost instantly and the synthesis chases the playback cursor. Combined with the Three.js visualizer, speakers see their voice as it forms.

## What we learned

1. Accent is prosody, not pronunciation tables — tune the rhythm, not the dictionary.
2. Streaming changes the product: instant first-audio beats perfect full-file quality.
3. Evaluate with native ears. Objective scores (MOS, WER) missed accent errors our testers caught in seconds.

If your users don't sound like the training data, your voice product has an accent gap too. It's fixable — and the fix is smaller than you think.`,
  },
  {
    slug: "apex-3000-daily-learners",
    title: "Apex: What 3,000 Daily Learners Taught Us About EdTech",
    excerpt:
      "Signup flows, study streaks, and the unglamorous work of keeping learners coming back every day.",
    date: "2025-11-08",
    tags: ["Frontend", "Next.js", "EdTech"],
    readMinutes: 7,
    cover: "/images/project1.png",
    content: `## Scale changes the questions

At 100 users, every problem is a feature problem. At 3,000 daily visitors and 2,000+ registered learners, the problems become flow problems: where do people drop off, what brings them back, and what quietly breaks at volume.

Apex is a study platform built with React, Next.js, Node.js and MongoDB. Here is what the traffic taught us.

## Lesson 1: the signup flow is the product

Our biggest lever was never a feature — it was the first 60 seconds. We cut signup from five steps to two (email, then straight into a study session; profile details later). Completion jumped, and daytime traffic compounded because every new learner arrived during study hours and stayed.

> Optimize the doorway before you decorate the rooms.

![Apex study platform](/images/exp1.png)

## Lesson 2: streaks beat reminders

Email reminders got single-digit open rates. A simple daily streak counter with a visible flame kept learners returning at 3x the rate. The mechanism is ancient and it works: nobody wants to break the chain.

Implementation is trivial — a per-user day-stamp array and a counter. The hard part is resisting the urge to over-gamify: one streak, no coins, no leaderboards competing with studying itself.

## Lesson 3: performance is a retention feature

Study sessions happen on cheap Android phones with patchy connections. We learned to treat every kilobyte as a retention decision:

- Route-level code splitting so the study room loads first.
- MongoDB indexes on exactly the two queries the homepage runs.
- Optimistic UI on every study action — the app responds instantly, the server catches up.

## The stack, honestly

Next.js for the frontend and routing, Node APIs for study logic, MongoDB for everything document-shaped. Nothing exotic — the wins came from flow and speed, not architecture fashion.

If you're building learning software: watch the doorway, protect the streak, and ship it light.`,
  },
  {
    slug: "agent-with-me-digital-rentals",
    title: "Agent With Me: Taking Rentals Fully Digital in Weeks",
    excerpt:
      "From paper forms and phone calls to listings, booking, and accounts — the playbook for digitizing a local market.",
    date: "2025-08-19",
    tags: ["Frontend", "Product"],
    readMinutes: 5,
    cover: "/images/project2.png",
    content: `## The starting point

Renting a place meant paper forms, phone calls, and driving across town to view flats that didn't match their descriptions. Agents drowned in repetitive inquiries; seekers drowned in noise.

Agent With Me compressed the whole flow — listings, search, booking, accounts — into one mobile-first web app. 100+ users onboard in the first stretch.

## What we shipped first (and deliberately didn't)

V1 was ruthlessly narrow:

- **Listings with honest photos** — structured fields (price, area, rooms) so search actually filters.
- **Booking flow** — request a viewing, agent confirms, both get notified.
- **Accounts** — seekers save favorites, agents manage their stock.

What we skipped: payments, chat, reviews. Each would have doubled the scope. The rule was simple — digitize the existing behavior before inventing new behavior.

![Agent With Me mobile rentals](/images/exp2.png)

## Mobile-first is not a slogan here

The entire market is on phones, often mid-range devices on 3G/4G. So:

- Every page works at 360px wide without horizontal scroll.
- Images lazy-load; listing cards render text first.
- Forms are thumb-sized with big tap targets and minimal typing.

## The unglamorous backend

React frontend, Node.js APIs, MongoDB for listings and bookings. The interesting engineering wasn't the stack — it was the data model: keeping listing state (available, booked, let) consistent when agents and seekers act concurrently. Boring, careful status transitions beat clever architecture.

## Takeaways for local-marketplace builders

1. Mirror the offline flow first; optimize second.
2. Structured data (fields, not free text) is what makes search and filters possible.
3. Ship the narrowest thing that replaces the phone call — then expand.`,
  },
  {
    slug: "hardware-wall-sensors-dashboards",
    title: "From Pixels to PCBs: Why I'm Building a Hardware Wall",
    excerpt:
      "Edge sensors, MQTT streams, and live telemetry dashboards — taking the portfolio off the screen.",
    date: "2026-05-30",
    tags: ["Hardware", "ESP32", "MQTT"],
    readMinutes: 4,
    cover: "/images/devices.png",
    content: `## Software hits a ceiling

After years of shipping web apps, I kept running into the same wall: everything I built lived behind glass. I wanted systems that sense the physical world — temperature, motion, power — and report back live.

So the next wall I'm building is hardware: ESP32 sensor fleets, MQTT streams, and realtime dashboards that twitch with real data.

![Sensor tile concept](/images/project3.png)

## The anatomy of a sensor tile

Each concept on the hardware wall follows one pattern:

- **Sense** — an ESP32 reads its environment on a fixed cadence.
- **Stream** — readings publish over MQTT, a protocol designed for flaky networks and tiny payloads.
- **Show** — a React dashboard subscribes and renders live charts, thresholds, and alerts.

Three hops, each dumb and replaceable. When a sensor dies, you swap hardware, not architecture.

## Why MQTT and not HTTP

Polling a REST endpoint every second from fifty devices is how you melt a small server. MQTT flips it around: devices publish only when there's news, the broker fans out to whoever is listening. Idle devices cost nearly nothing.

## What counts as "done"

A hardware concept graduates from placeholder when it runs unattended for a week: sensors reporting, dashboard live, alerts firing on real thresholds. Until then, it's a beautiful mock with honest wiring underneath.

Watch the wall — the Sentinel fleet is first in line.`,
  },
];

export const getPost = (slug) => seedPosts.find((p) => p.slug === slug);

export const formatDate = (iso) => {
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};
