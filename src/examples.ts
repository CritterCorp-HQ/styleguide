import budget from "./assets/examples/budget-feature-1.png";
import leeroy from "./assets/examples/leeroy-hero.png";
import manager from "./assets/examples/manager-imprint.png";
import orly from "./assets/examples/orly-hero.png";
import cats from "./assets/examples/tile-cats.png";
import hampster from "./assets/examples/tile-hampster.png";
export const examples = {
  manager: [manager, "Management raises a finger beneath a furious brow."],
  leeroy: [leeroy, "Leeroy races out of a meeting leaving a trail of paper."],
  budget: [budget, "The badger sorts coins while Hampster offers a record."],
  cats: [cats, "CATS displays bookmarks in a metal claw."],
  hampster: [hampster, "Hampster lectures with a raised finger."],
  orly: [orly, "A correction flutters down as Orly reads the morning paper."],
} as const;
