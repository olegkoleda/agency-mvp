import { client } from "./client";

export interface HomePage {
  title: string;
  description: string;
}

export async function getHomePage(): Promise<HomePage | null> {
  // Exact same query as in Vision tool
  const query = `*[_type == "home"][0] {
    title,
    description
  }`;

  try {
    if (process.env.NODE_ENV === "development") {
      console.log("🔍 Fetching home page with query:", query);
    }
    
    // Default fetch should work for published documents
    const result = await client.fetch(query);
    
    if (process.env.NODE_ENV === "development") {
      console.log("🔍 Query result:", result);
    }
    
    return result;
  } catch (error) {
    console.error("❌ Error fetching home page:", error);
    if (error instanceof Error) {
      console.error("Error message:", error.message);
    }
    return null;
  }
}

export interface Page {
  title: string;
  subtitle?: string;
}

export async function getPage(): Promise<Page | null> {
  const query = `*[_type == "page"][0] {
    title,
    subtitle
  }`;

  try {
    if (process.env.NODE_ENV === "development") {
      console.log("🔍 Fetching page with query:", query);
    }
    
    // Default fetch should work for published documents
    const result = await client.fetch(query);
    
    if (process.env.NODE_ENV === "development") {
      console.log("🔍 Query result:", result);
    }
    
    return result;
  } catch (error) {
    console.error("❌ Error fetching page:", error);
    if (error instanceof Error) {
      console.error("Error message:", error.message);
    }
    return null;
  }
}

export async function getAllPages(): Promise<Page[]> {
  const query = `*[_type == "page"] | order(_createdAt desc) {
    _id,
    title,
    subtitle
  }`;

  try {
    if (process.env.NODE_ENV === "development") {
      console.log("🔍 Fetching all pages with query:", query);
    }
    
    // Default fetch should work for published documents
    const result = await client.fetch(query);
    
    if (process.env.NODE_ENV === "development") {
      console.log("🔍 Query result:", result);
    }
    
    return result || [];
  } catch (error) {
    console.error("❌ Error fetching pages:", error);
    if (error instanceof Error) {
      console.error("Error message:", error.message);
    }
    return [];
  }
}
