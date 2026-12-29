/** Haircuts for the bust: each brings its own colours, which the hero borrows for its blobs. */
export type Cut = { id: string; name: string; colors: string[]; blobA: string; blobB: string };
export const cuts: Cut[] = [
  { id: "curls", name: "The Curls", colors: ["#b9ff2c", "#6d2bff", "#ff5cab", "#f3f0ea", "#ff5a1f"], blobA: "#6d2bff", blobB: "#b9ff2c" },
  { id: "mohawk", name: "The Mohawk", colors: ["#ff3f8e", "#ff5a1f", "#ffc81f", "#ff3f8e"], blobA: "#ff5a1f", blobB: "#ff5cab" },
  { id: "beehive", name: "The Beehive", colors: ["#ffc81f", "#ffdf73", "#ff9a1f", "#2f5bff"], blobA: "#2f5bff", blobB: "#ffc81f" },
  { id: "spikes", name: "The Alarm Clock", colors: ["#2f5bff", "#58d6ff", "#f3f0ea", "#b9ff2c"], blobA: "#b9ff2c", blobB: "#2f5bff" },
  { id: "bowl", name: "The Bowl", colors: ["#ff5a1f", "#ff7d4d", "#ff5a1f", "#6d2bff"], blobA: "#ff5cab", blobB: "#6d2bff" },
  { id: "bad", name: "The Bad Hair Day", colors: ["#f3f0ea", "#ff5cab", "#b9ff2c", "#2f5bff", "#ffc81f"], blobA: "#ffc81f", blobB: "#ff5a1f" },
];
