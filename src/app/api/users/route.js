import db from "../../lib/db";

export async function GET() {
    const connection = await db;
    const [rows] = await connection.execute("SELECT * FROM users");
    return Response.json(rows);
}

export async function POST(request) {
    try {
        const { name, email } = await request.json();

        // ✅ validation
        if (!name || !email) {
            return Response.json(
                { message: "Name and email are required" },
                { status: 400 }
            );
        }

        const connection = await db;

        // ✅ FIXED QUERY
        const [result] = await connection.execute(
            "INSERT INTO users(name,email) VALUES (?, ?)",
            [name, email]
        );

        return Response.json({
            message: "User created successfully",
            result
        });

    } catch (error) {
        // ✅ FIXED ERROR HANDLING
        return Response.json(
            { message: error.message },
            { status: 500 }
        );
    }
}