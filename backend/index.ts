import { autonomousAgent } from "./src/agents/autonomousAgent";

async function main() {

  const result = await autonomousAgent(
    "Research the benefits of AI agents"
  );

  console.log(result);
}

main();