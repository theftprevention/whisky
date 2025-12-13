import type { Whisky } from '../types/whisky';

const rye: Whisky[] = [
  {
    name: "Grand Traverse Isles O' Rye",
    proof: 100,
    region: "Traverse City, MI",
    mix: true,
  },
  {
    name: "Colonel E.H. Taylor Straight Rye",
    proof: 100,
    region: "Frankfort, KY",
  },
  {
    name: "Angel's Envy Peated Cask Rye",
    proof: 100,
    region: "Louisville, KY",
    age: 6,
  },
  {
    name: "New Riff Kentucky Straight Rye",
    proof: 100,
    region: "Newport, KY",
    mix: true,
  },
  {
    name: "Smoke Wagon Malted Straight Rye",
    proof: 57.95 * 2,
    region: "Las Vegas, NV",
  },
];

export default rye;
