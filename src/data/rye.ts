import type { Whisky } from '../types/whisky';

const rye: Whisky[] = [
  {
    name: "Old Overholt 12-year Cask Strength",
    proof: 117,
    region: "Clermont, KY",
  },
  {
    name: "Colonel E.H. Taylor Straight Rye",
    proof: 100,
    region: "Frankfort, KY",
    mix: true,
  },
  {
    name: "Middle West Cask Strength Rye",
    proof: 124.6,
    region: "Columbus, OH",
  },
  {
    name: "A Midwinter Night's Dram Act 12 Scene 7",
    proof: 49.3 * 2,
    region: "Park City, UT",
  },
  {
    name: "Sagamore Spirit Reseve Series PX Sherry Finish",
    proof: 106,
    region: "Baltimore, MD",
  },
];

export default rye;
