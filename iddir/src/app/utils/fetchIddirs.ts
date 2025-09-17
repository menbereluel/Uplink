

export async function fetchIddirs() {
  const baseUrl = '/api/iddirs';
  try {
    const response = await fetch(baseUrl);
    if (!response.ok) {
      throw new Error('Something went wrong, ' + response.statusText);
    }
    const result = await response.json();
    return result;
  } catch (error) {
    throw new Error('Failed to fetch iddirs ' + (error as Error).message);
  }
}
