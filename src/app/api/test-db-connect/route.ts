import dbConnect from "@/lib/dbConnect";

export async function GET(req: Request) {
  try {
    await dbConnect();
    return new Response("Database connected successfully", { status: 200 });
  } catch (error) {
    console.error("Database connection failed", error);
    return new Response("Failed to connect to the database", { status: 500 });
  }
}
