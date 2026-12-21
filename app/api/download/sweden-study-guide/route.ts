import { readFile } from "node:fs/promises";
import path from "node:path";

const FILE_NAME = "Cryptic-Solutions-Sweden-and-SI-Scholarship-Guide.pdf";

export async function GET() {
  try {
    const filePath = path.join(process.cwd(), "assets", "pdfs", FILE_NAME);
    const file = await readFile(filePath);

    return new Response(new Uint8Array(file), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${FILE_NAME}"`,
        "Cache-Control": "private, max-age=0, must-revalidate",
      },
    });
  } catch (error) {
    console.error("Sweden guide download error:", error);
    return Response.json(
      { error: "The guide is temporarily unavailable." },
      { status: 500 },
    );
  }
}
