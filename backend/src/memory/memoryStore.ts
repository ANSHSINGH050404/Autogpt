export const memory: string[] = [];

export function addMemory(entry: string) {
  memory.push(entry);
}

export function getMemory() {
  return memory.join("\n");
}