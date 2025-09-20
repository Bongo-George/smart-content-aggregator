import axios from "axios";

export async function generateSummary(content: string): Promise<string> {
  try {
    if (!process.env.RUNPOD_ENDPOINT_ID) {
      throw new Error("RUNPOD_ENDPOINT_ID is not set in environment variables");
    }

    const response = await axios.post(
      `https://api.runpod.ai/v2/${process.env.RUNPOD_ENDPOINT_ID}/run`,
      {
        input: {
          text: content
        }
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.RUNPOD_API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    // Many RunPod models return { output: "..." }
    return response.data.output || "Summary unavailable";
  } catch (err) {
    console.error("RunPod summarization failed:", err);
    return content.substring(0, 200) + "...";
  }
}
