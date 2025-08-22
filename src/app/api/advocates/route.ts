import db from "../../../db";
import { advocates } from "../../../db/schema";
import { advocateData } from "../../../db/seed/advocates";
import { Advocate, AdvocatesResponse } from "../../../types";
import { NextRequest } from "next/server";

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest): Promise<Response> {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('query');
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '50');
    
    // Use database if available, otherwise fallback to static data
    let data: Advocate[] = advocateData;
    
    if (db && process.env.DATABASE_URL) {
      // const data = await db.select().from(advocates).limit(limit).offset((page - 1) * limit);
    }
    
    // Apply basic server-side filtering if query exists
    if (query) {
      const searchTerm = query.toLowerCase();
      data = data.filter((advocate) => {
        const fullName = `${advocate.firstName} ${advocate.lastName}`.toLowerCase();
        const specialtiesString = advocate.specialties.join(' ').toLowerCase();
        
        return (
          fullName.includes(searchTerm) ||
          advocate.city.toLowerCase().includes(searchTerm) ||
          advocate.degree.toLowerCase().includes(searchTerm) ||
          specialtiesString.includes(searchTerm) ||
          advocate.yearsOfExperience.toString().includes(searchTerm)
        );
      });
    }
    
    // Apply pagination
    const total = data.length;
    const paginatedData = data.slice((page - 1) * limit, page * limit);
    
    const response: AdvocatesResponse = {
      data: paginatedData,
      total,
      page,
      limit
    };

    return Response.json(response, {
      headers: {
        'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300'
      }
    });
  } catch (error) {
    console.error('Error fetching advocates:', error);
    return Response.json(
      { error: 'Failed to fetch advocates' },
      { status: 500 }
    );
  }
}
