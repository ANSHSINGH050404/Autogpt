import { llm } from "../llm/gemini";
import { addMemory, getMemory } from "../memory/memoryStore";
import { calculator } from "../tools/calculator";
import { Search } from "../tools/search";


export async function autonomousAgent(goal: string) {
    
    let step=0;

    while(step<5){

        const context= getMemory();

        const prompt = `
You are an autonomous AI agent.

Goal: ${goal}

Previous memory:
${context}

Decide next action.

Available tools:
1. search
2. calculator

Respond in JSON:
{
 "tool": "",
 "input": ""
}
`;

        const response = await llm(prompt);
        
        let action: { tool?: string; input?: string } = {};
        try {
            // Remove markdown code block formatting before parsing
            const cleanedResponse = (response || "{}")
                .replace(/```json/gi, "")
                .replace(/```/g, "")
                .trim();
            
            // Extract just the JSON object part if there is any other text
            const jsonStart = cleanedResponse.indexOf("{");
            const jsonEnd = cleanedResponse.lastIndexOf("}");
            
            if (jsonStart !== -1 && jsonEnd !== -1 && jsonEnd >= jsonStart) {
                action = JSON.parse(cleanedResponse.substring(jsonStart, jsonEnd + 1));
            }
        } catch (error) {
            console.error("Parsing error:", error);
        }

        if(action.tool==="search"){
            const result = await Search(action.input || "");
            addMemory(`Search result: ${result}`);
        }

        if(action.tool==="calculator"){
            const result = await calculator(action.input || "");
            addMemory(`Calculator result: ${result}`);
        }
        
        addMemory(`Step ${step} completed`);
        step++;
    }

    return getMemory();
}

