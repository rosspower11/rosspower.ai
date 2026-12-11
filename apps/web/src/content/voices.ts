import { asset } from "@rosspower/ui/lib/asset";

/**
 * "In their words": people Ross has trained, quoted word for word from their recorded case studies
 * (aipowered.xyz/case-study/students). Generated from aipowered-website src/lib/page-content/stories.ts.
 * A leading "…" marks a quote that starts mid-sentence. Never reword these.
 */
const film = (file: string) =>
  `https://aipowered-assets.com/aipowered-website/media/case-study/${file}`;
const photo = (slug: string) => asset(`images/stories/${slug}.jpg`);

export const voices = {
  label: "In their words",
  body: "Reflections from people Ross has trained.",
  more: {
    label: "See every student story",
    href: "https://www.aipowered.xyz/case-study/students",
  },
  films: [
    {
      name: "Jamie Roy",
      role: "Connection facilitator",
      quote:
        "He could teach a teenage child. He could teach a high-end corporate CEO. And he could also teach my mum.",
      video: film("jamie-roy-highlights.mp4?v=2"),
      poster: "/static/voices/jamie-roy-highlights-poster.jpg",
    },
    {
      name: "Eliot Tom",
      role: "Co-founder, Maximy",
      quote:
        "…probably the best money that I've spent this year. It has completely changed my life, how I work…",
      video: film("eliot-tom-highlights.mp4?v=2"),
      poster: "/static/voices/eliot-tom-highlights-poster.jpg",
    },
    {
      name: "Daniel Acutt",
      role: "Business owner",
      quote:
        "…everything to do with our marketing, our sales, our messaging, is all done with me and my AI now…",
      video: film("daniel-acutt-highlights.mp4?v=2"),
      poster: "/static/voices/daniel-acutt-highlights-poster.jpg",
    },
    {
      name: "Charlie Parker",
      role: "Climate consultant",
      quote:
        "he was an excellent communicator and is able to describe and distill really complex topics into stuff that's easy to understand and really relatable.",
      video: film("charlie-parker-highlights.mp4?v=2"),
      poster: "/static/voices/charlie-parker-highlights-poster.jpg",
    },
    {
      name: "Ashley Blackmore",
      role: "Executive coach, Ashley Blackmore Coaching",
      quote:
        "The way he explains stuff is light. It's easy. It doesn't get too complex.",
      video: film("ashley-blackmore-interview.mp4"),
      poster: "/static/voices/ashley-blackmore-interview-poster.jpg",
    },
    {
      name: "James Wilkinson",
      role: "Sports apparel consultant",
      quote:
        "I worked with Ross for six weeks… and we launched a new business and built an entirely new website using… Claude",
      video: film("james-wilkinson-interview.mp4"),
      poster: "/static/voices/james-wilkinson-interview-poster.jpg",
    },
    {
      name: "Simon Piccirillo",
      role: "Marketing and PR professional",
      quote:
        "…can see that I can do a lot of stuff that I thought I had to outsource to people…",
      video: film("simon-piccirillo-highlights.mp4?v=2"),
      poster: "/static/voices/simon-piccirillo-highlights-poster.jpg",
    },
    {
      name: "Miri Parada",
      role: "Programme participant",
      quote: "I was attending his cohort for AI and I created all my business.",
      video: film("miri-parada-case-study.mp4"),
      poster: "/static/voices/miri-poster.jpg",
    },
  ],
  quotes: [
    {
      name: "Doris Au Yeung",
      role: "1:1 coach",
      quote: "I feel like I have a whole team behind me.",
      photo: photo("doris"),
    },
    {
      name: "Jamie Roy",
      role: "Connection facilitator",
      quote:
        "…it definitely brought me up to speed. So I feel so much more confident… in the working world.",
      photo: photo("jamie"),
    },
    {
      name: "Eliot Tom",
      role: "Co-founder, Maximy",
      quote: "…it's fundamentally changed how I run my business.",
      photo: photo("eliot"),
    },
    {
      name: "Daniel Acutt",
      role: "Business owner",
      quote:
        "Previously, we would ask somebody to do that for us. Now we can actually do it ourselves.",
      photo: photo("daniel"),
    },
    {
      name: "Charlie Parker",
      role: "Climate consultant",
      quote: "the program's been great, it's been a real eye opener",
      photo: photo("charlie"),
    },
    {
      name: "Ashley Blackmore",
      role: "Executive coach, Ashley Blackmore Coaching",
      quote: "As much as I thought I was embracing it, it was passing me by.",
      photo: photo("ashley"),
    },
    {
      name: "James Wilkinson",
      role: "Sports apparel consultant",
      quote:
        "I didn't need to add anything to it or hire anybody else to like patch it up.",
      photo: photo("james"),
    },
    {
      name: "Simon Piccirillo",
      role: "Marketing and PR professional",
      quote:
        "…this basically gonna accelerate their time learning something and put them, say, six months to twelve months ahead of where they are now.",
      photo: photo("simon"),
    },
    {
      name: "Miri Parada",
      role: "Programme participant",
      quote:
        "I think Ross is fantastic in what he's doing with AI. It's amazing.",
      photo: photo("miri"),
    },
    {
      name: "Doris Au Yeung",
      role: "1:1 coach",
      quote:
        "I feel like I have a whole team behind me. I'm able to build websites, I'm able to build offers, I'm able to get tasks done…",
      photo: photo("doris"),
    },
    {
      name: "Jamie Roy",
      role: "Connection facilitator",
      quote:
        "…without that and the support of Ross to take you on that journey, I wouldn't have known really where to start.",
      photo: photo("jamie"),
    },
    {
      name: "Eliot Tom",
      role: "Co-founder, Maximy",
      quote:
        "…anything that I produce is 10 times quicker than what I would have done previously. So as a small business owner, the amount of hours and time that it's freed up my week has been incredible.",
      photo: photo("eliot"),
    },
    {
      name: "Daniel Acutt",
      role: "Business owner",
      quote:
        "So, I mean, our entire website has been rebuilt using Ross's method.",
      photo: photo("daniel"),
    },
    {
      name: "Charlie Parker",
      role: "Climate consultant",
      quote:
        "the most eye-opening bit has been ability to create artifacts and ship them.",
      photo: photo("charlie"),
    },
    {
      name: "Ashley Blackmore",
      role: "Executive coach, Ashley Blackmore Coaching",
      quote:
        "I'm massively more aware of what AI's potential is. I'm massively more aware of how I can use it.",
      photo: photo("ashley"),
    },
    {
      name: "James Wilkinson",
      role: "Sports apparel consultant",
      quote:
        "I didn't need to add anything to it or hire anybody else to like patch it up. It was like very complete.",
      photo: photo("james"),
    },
    {
      name: "Simon Piccirillo",
      role: "Marketing and PR professional",
      quote:
        "So it kinda makes logical sense both in a time sense, financial sense because you're just gonna get a lot more from what you're doing right now.",
      photo: photo("simon"),
    },
    {
      name: "Miri Parada",
      role: "Programme participant",
      quote: "The program is so well designed…",
      photo: photo("miri"),
    },
    {
      name: "Doris Au Yeung",
      role: "1:1 coach",
      quote: "It took me like less than an hour to build my own products.",
      photo: photo("doris"),
    },
    {
      name: "Jamie Roy",
      role: "Connection facilitator",
      quote:
        "…there's absolutely no way, absolutely no way. I could have done that without Ross's support.",
      photo: photo("jamie"),
    },
    {
      name: "Eliot Tom",
      role: "Co-founder, Maximy",
      quote:
        "…there's a big difference having between consuming information and actually having someone to walk you through step by step and actually do the actual work, ask questions…",
      photo: photo("eliot"),
    },
    {
      name: "Daniel Acutt",
      role: "Business owner",
      quote:
        "I feel like Ross is a person that really cares about the outcome. He's very outcome driven.",
      photo: photo("daniel"),
    },
    {
      name: "Charlie Parker",
      role: "Climate consultant",
      quote: "I think it's been a real game changer actually.",
      photo: photo("charlie"),
    },
    {
      name: "Ashley Blackmore",
      role: "Executive coach, Ashley Blackmore Coaching",
      quote:
        "I feel better able to embrace AI and actually use AI and get something from it.",
      photo: photo("ashley"),
    },
    {
      name: "James Wilkinson",
      role: "Sports apparel consultant",
      quote:
        "everything that was taught and explained in the lesson was like clear and very easily understood.",
      photo: photo("james"),
    },
    {
      name: "Simon Piccirillo",
      role: "Marketing and PR professional",
      quote:
        "It doesn't make sense to wait to work things out or just not work things out.",
      photo: photo("simon"),
    },
    {
      name: "Miri Parada",
      role: "Programme participant",
      quote:
        "…not by Claude himself, but by the creative, intelligent mind that Ross is.",
      photo: photo("miri"),
    },
    {
      name: "Doris Au Yeung",
      role: "1:1 coach",
      quote: "I think Ross is a genius.",
      photo: photo("doris"),
    },
    {
      name: "Jamie Roy",
      role: "Connection facilitator",
      quote:
        "…as the weeks went on, we progressed deeper and deeper into the more technical elements, but it was layered and structured very, very well.",
      photo: photo("jamie"),
    },
    {
      name: "Eliot Tom",
      role: "Co-founder, Maximy",
      quote:
        "Because it was broken down step by step, it was incredibly easy to be able to learn and put the skills into practice.",
      photo: photo("eliot"),
    },
    {
      name: "Daniel Acutt",
      role: "Business owner",
      quote: "Having worked with Ross for me was exceptional",
      photo: photo("daniel"),
    },
    {
      name: "Charlie Parker",
      role: "Climate consultant",
      quote:
        "it's something that I wasn't expecting to be able to deliver before the cohort.",
      photo: photo("charlie"),
    },
    {
      name: "Ashley Blackmore",
      role: "Executive coach, Ashley Blackmore Coaching",
      quote: "he's very good at making AI accessible.",
      photo: photo("ashley"),
    },
    {
      name: "James Wilkinson",
      role: "Sports apparel consultant",
      quote:
        "Ross used very good analogies and like working stories to help us understand what we didn't understand.",
      photo: photo("james"),
    },
    {
      name: "Simon Piccirillo",
      role: "Marketing and PR professional",
      quote:
        "Everything's very laid out. In a structured process with the homework. And you kinda just have to follow it.",
      photo: photo("simon"),
    },
    {
      name: "Doris Au Yeung",
      role: "1:1 coach",
      quote:
        "…he is able to actually break it down in a way that is digestible for you, step by step, so that you can do it.",
      photo: photo("doris"),
    },
    {
      name: "Jamie Roy",
      role: "Connection facilitator",
      quote:
        "…when you think of those calls on Tuesday, they were for an hour and a half, you click your fingers and they were over.",
      photo: photo("jamie"),
    },
    {
      name: "Eliot Tom",
      role: "Co-founder, Maximy",
      quote:
        "Ross is amazing. He's really brilliant to learn from. He creates a really psychologically safe space for the group around him…",
      photo: photo("eliot"),
    },
    {
      name: "Charlie Parker",
      role: "Climate consultant",
      quote:
        "Time well spent learning, collaborating and building stuff that will be hugely valuable to your work in future.",
      photo: photo("charlie"),
    },
    {
      name: "Ashley Blackmore",
      role: "Executive coach, Ashley Blackmore Coaching",
      quote: "If you're not embracing AI, somewhere your competitors are.",
      photo: photo("ashley"),
    },
    {
      name: "James Wilkinson",
      role: "Sports apparel consultant",
      quote:
        "I would highly recommend anybody who wants to understand how to use AI better to sit with Ross and this course",
      photo: photo("james"),
    },
    {
      name: "Simon Piccirillo",
      role: "Marketing and PR professional",
      quote:
        "…the prompts that gives you as part of the homework so you can complete the tasks were probably the most impressive thing because they set up the whole process.",
      photo: photo("simon"),
    },
    {
      name: "Doris Au Yeung",
      role: "1:1 coach",
      quote:
        "Now having learned how to use AI, I literally have a team behind me and I feel like I can do anything I desire. I can create anything I desire.",
      photo: photo("doris"),
    },
    {
      name: "Jamie Roy",
      role: "Connection facilitator",
      quote:
        "…Ross is just way, way ahead of us all… but he can communicate it in a way which makes sense and is also enjoyable.",
      photo: photo("jamie"),
    },
    {
      name: "Eliot Tom",
      role: "Co-founder, Maximy",
      quote: "And has essentially been my analyst, which has been incredible.",
      photo: photo("eliot"),
    },
    {
      name: "Simon Piccirillo",
      role: "Marketing and PR professional",
      quote:
        "I kinda created my own dashboard to do my own finances, my own family, my own my own CRM.",
      photo: photo("simon"),
    },
    {
      name: "Doris Au Yeung",
      role: "1:1 coach",
      quote: "…it will change your professional life and your personal life.",
      photo: photo("doris"),
    },
    {
      name: "Jamie Roy",
      role: "Connection facilitator",
      quote:
        "It's not just about helping someone do one thing. It's actually helping them change the way they look at how they can run their business",
      photo: photo("jamie"),
    },
    {
      name: "Jamie Roy",
      role: "Connection facilitator",
      quote:
        "…what he's building is what so many business professional people actually need.",
      photo: photo("jamie"),
    },
    {
      name: "Jamie Roy",
      role: "Connection facilitator",
      quote: "…huge value from doing it from a community perspective.",
      photo: photo("jamie"),
    },
  ],
};
