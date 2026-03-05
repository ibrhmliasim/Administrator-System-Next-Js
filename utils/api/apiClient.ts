// utils/api/apiClient.ts
// 統合されたJSON/ヘッダー処理

export async function apiFetch<T>(
  url: string,
  options: RequestInit = {}
): Promise<{ response: Response; data: T }> {
  try {
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      ...options,
    });

    let data: T;
    try {
      data = await response.json();
    } catch {
      data = {} as T;
    }

    return { response, data };
  } catch (error) {
    if (error instanceof Error && error.name === 'AbortError') {
      throw error; 
    }

    console.error('NETWORK ERROR:', error);
    throw error;
  }
}



