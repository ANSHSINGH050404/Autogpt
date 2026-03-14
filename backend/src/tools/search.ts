export async function Search(query: string) {
  const apiKey = 'xczwZBCcuZmcJMwCVck5Hv5Q'; 
  const url = new URL("https://www.searchapi.io/api/v1/search");
  
  const params = {
    engine: "google",
    q: query,
  };

  try {
    const response = await fetch(`${url}?${new URLSearchParams(params)}`, {
      method: "GET",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Accept": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`SearchApi error: ${response.statusText}`);
    }

    const data:any = await response.json();
     console.log(data.organic_results);
    // Extracting organic results from the response
    return (data.organic_results || []).map((result: any) => ({
      title: result.title,
      link: result.link,
      snippet: result.snippet,
      position: result.position
    }));
   
    
  } catch (error) {
    console.error("Search failed:", error);
    return [];
  }
}
