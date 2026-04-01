import Constants from "expo-constants";
import { Preferences, Job } from "@/hooks/use-job-store";

const getServerUrl = () => {
  if (typeof window !== "undefined" && window.location?.hostname) {
    const h = window.location.hostname;
    return `http://${h}:3000`;
  }

  const hostUri = Constants.expoConfig?.hostUri?.split(":")[0];
  const host = hostUri || "localhost";

  // Android emulator needs 10.0.2.2 to reach host machine
  const finalHost =
    host === "localhost" || host === "127.0.0.1" ? "10.0.2.2" : host;

  return `http://${finalHost}:3000`;
};

const SERVER_URL = getServerUrl();
console.log("Connecting to server at:", SERVER_URL);

export const scrapeJobsWithMCP = async (
  preferences: Preferences,
): Promise<Job[]> => {
  const response = await fetch(`${SERVER_URL}/scrape`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(preferences),
  });

  if (!response.ok) {
    throw new Error(`Server error: ${response.status}`);
  }

  const jobs: Job[] = await response.json();
  return jobs;
};
