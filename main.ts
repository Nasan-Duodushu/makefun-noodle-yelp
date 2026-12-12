// A packet of instant noodles files its review of the human.
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

const stars = "★☆☆☆☆";
const complaint =
  "Third packet this week, boiled at 2:14 a.m. in the mug unwashed since Tuesday; he calls it dinner, as if a 9 a.m. deadline were a seasoning.";
const verdict = "Management notified; management is me, dissolving.";

const review = [stars, complaint, verdict].join(" ");
if (review.length > 199) throw new Error(`review runs ${review.length} chars, cap is 199`);
if (/[\r\n]/.test(review)) throw new Error("a Yelp review, but one line");

const destination = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(destination), { recursive: true });
writeFileSync(destination, new TextEncoder().encode(review + "\n"));
console.log(`${review.length} chars: ${review}`);
