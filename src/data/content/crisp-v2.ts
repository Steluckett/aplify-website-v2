/**
 * Copy for Home (`/`, built as "v2"): the same page as Home with a live demo in the
 * hero. Built 15 Dec 2026 beside the current Home, which stays at `/`
 * untouched, so the two can be compared.
 *
 * The demo is Aplify in miniature, tappable: a job search first (so the
 * hero doesn't say Aplify is only an application form: Stephen,
 * 15 Dec 2026), then the job's own page, then Aplify Apply. Nothing typed or tapped leaves the
 * browser, and the demo says so at the start and the end (V2_HANDOVER §6.7).
 * No file is ever picked: the CV step adds a named sample.
 *
 * The jobs, travel times and questions are illustrative. The places are
 * real parts of Leeds (§6.6) and the times are plausible from Kirkstall, so
 * the order changes with how you travel, which is the feature being shown.
 */
import { unwidow } from "@/utils/text/no-widow";

export const v2Demo = unwidow({
  label: "Try a job search and an application",
  status: "Try me",
  steps: ["Search", "Job", "Questions", "Details", "CV", "Done"],
  stepWord: "Step",
  of: "of",
  search: {
    title: "Jobs near you.",
    from: "Nearest first, from Kirkstall, Leeds",
    modesLabel: "How you travel",
    modes: [
      { id: "car", label: "Car" },
      { id: "bus", label: "Bus" },
      { id: "walk", label: "On foot" },
    ],
    /* Each job carries its own page: the pay up front, the hours, and a
       short summary, which is what Aplify's job clean-up produces. Pay is
       illustrative and set above the April 2026 National Living Wage. */
    jobs: [
      {
        title: "Support worker",
        place: "Headingley",
        car: 7,
        bus: 18,
        walk: 26,
        pay: "£13.10 an hour",
        hours: "Full or part time",
        summary:
          "Support adults with learning disabilities to live the way they choose, at home and out in Headingley.",
        duties: [
          "Help with daily routines, meals and medication",
          "Go along to appointments, activities and days out",
          "Keep clear notes so the next shift knows what happened",
        ],
        offer: [
          "Paid training and a recognised care qualification",
          "Shifts planned four weeks ahead",
          "No experience needed, just patience and good humour",
        ],
      },
      {
        title: "Night warehouse operative",
        place: "Holbeck",
        car: 11,
        bus: 27,
        walk: 55,
        pay: "£13.40 an hour",
        hours: "Nights, four on, four off",
        summary:
          "Pick, pack and load on the night shift at a busy distribution centre, with full training.",
        duties: [
          "Pick and pack orders with a handheld scanner",
          "Load and unload vehicles safely",
          "Keep your aisle clear, stocked and labelled",
        ],
        offer: [
          "Night rate on every shift",
          "Free parking and a staffed canteen",
          "Forklift training after three months",
        ],
      },
      {
        title: "Customer service adviser",
        place: "City centre",
        car: 13,
        bus: 14,
        walk: 48,
        pay: "£25,500 a year",
        hours: "Monday to Friday",
        summary:
          "Answer customers by phone and chat, and sort out their problem the first time they ask.",
        duties: [
          "Answer calls and live chat from customers",
          "Put orders, refunds and deliveries right",
          "Pass on what customers keep asking for",
        ],
        offer: [
          "Two days a week from home after training",
          "25 days' holiday plus bank holidays",
          "A ten-minute walk from Leeds station",
        ],
      },
      /* Three more (Stephen, 19 Dec 2026: the phone wanted filling), and
         none of them care, so the list reads as any employer's. They match
         Home's search scene: same places, same pay. */
      {
        title: "Kitchen assistant",
        place: "Burley",
        car: 14,
        bus: 22,
        walk: 41,
        pay: "£12.80 an hour",
        hours: "Evenings and weekends",
        summary: "Keep a busy restaurant kitchen running: prep, wash-up and a clean pass, alongside the chefs.",
        duties: [
          "Prepare vegetables, salads and garnishes for service",
          "Keep the pot wash and the pass clear",
          "Check deliveries in and rotate the stock",
        ],
        offer: [
          "A meal on every shift and tips shared fairly",
          "Rotas out two weeks ahead",
          "A route to commis chef if you want it",
        ],
      },
      {
        title: "Delivery driver",
        place: "Hunslet",
        car: 17,
        bus: 31,
        walk: 62,
        pay: "£13.20 an hour",
        hours: "Monday to Friday, days",
        summary: "Deliver parcels across west Leeds in a company van, on a planned route, and be home by teatime.",
        duties: [
          "Load your van and follow the day's route",
          "Hand over parcels and get them signed for",
          "Check the van over before and after each shift",
        ],
        offer: [
          "A van, fuel and a phone provided",
          "No weekends and no nights",
          "A full UK licence is all you need",
        ],
      },
      {
        title: "Receptionist",
        place: "Chapel Allerton",
        car: 19,
        bus: 29,
        walk: 68,
        pay: "£13.00 an hour",
        hours: "Part time, mornings",
        summary: "Be the first person people meet at a busy office: the front desk, the phones and the meeting rooms.",
        duties: [
          "Welcome visitors and sign them in",
          "Answer and pass on calls",
          "Book meeting rooms and keep them ready",
        ],
        offer: [
          "School-hours shifts, four mornings a week",
          "25 days' holiday, pro rata",
          "Training on everything you will use",
        ],
      },
    ],
    min: "min",
    pick: "See the job:",
  },
  job: {
    by: { car: "by car", bus: "by bus", walk: "on foot" },
    dutiesTitle: "What you'll do",
    offerTitle: "What you get",
    apply: "Apply now",
    back: "Back to jobs",
  },
  questions: [
    "Do you have the right to work in the UK?",
    "Can you work weekends?",
    "Can you start within a month?",
  ],
  yes: "Yes",
  no: "No",
  details: {
    title: "Who's applying?",
    nameLabel: "First name",
    namePlaceholder: "Your first name",
    hint: "Optional here. It stays on this page.",
    next: "Continue",
  },
  cv: {
    title: "Add your CV.",
    add: "Add a sample CV",
    file: "Sample-CV.pdf",
    added: "Added. No file left your device.",
    hint: "On a real application this opens your phone's files.",
    send: "Send application",
  },
  done: {
    title: "Application sent.",
    titleNamed: "Thanks,",
    took: "Found a job and applied in",
    seconds: "seconds",
    second: "second",
    points: "No account. No password. No redirect.",
    again: "Start again",
  },
  unsuitable: {
    title: "This one isn't the right fit.",
    body: "This job needs a yes to that question. Better to know now than after filling everything in.",
    note: "This is the kind page a real candidate sees.",
    again: "Try again",
  },
} as const);
