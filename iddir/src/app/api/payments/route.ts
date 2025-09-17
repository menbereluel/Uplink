import { NextResponse } from "next/server";



export async function GET() {
const token = process.env.NEXT_PUBLIC_AUTH_TOKEN;
const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

  try {
    const response = await fetch(`${baseUrl}payments/`,{
      method:"GET",
      headers:{
        "Authorization":`Token ${token}`,
        "Content-Type":"application/json",
      },
    });
    const result = await response.json();
    return new Response(JSON.stringify(result), { status: 200 });
  } catch (error) {
    return new Response(JSON.stringify({ message: (error as Error).message }), { status: 500 });
  }
}
