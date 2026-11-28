
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export async function apiFetch<T>(endpoint: string): Promise<T> {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`);

    if (!response.ok) {
      throw new Error(`Failed to fetch data: ${response.status}`);
    }

    const result: T = await response.json();

    return result;

  } catch (error) {
    console.error("API Error:", error);

    throw error instanceof Error
      ? error
      : new Error("Something went wrong");
  }
}