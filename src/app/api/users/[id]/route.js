import db from "../../../lib/db";

export async function GET(request, { params }) {
    try {
        const resolvedParams = await params; // ✅ unwrap promise
        const id = resolvedParams.id;

        console.log("Resolved params:", resolvedParams);
        console.log("ID:", id);

        if (!id) {
            return Response.json(
                { message: "ID is required" },
                { status: 400 }
            );
        }

        const connection = await db;

        const [rows] = await connection.execute(
            "SELECT * FROM users WHERE id = ?",
            [id]
        );

        if (rows.length === 0) {
            return Response.json(
                { message: "User not found" },
                { status: 404 }
            );
        }

        return Response.json(rows[0]);

    } catch (error) {
        console.error("ERROR:", error);
        return Response.json(
            { error: error.message },
            { status: 500 }
        );
    }
}


export async function PUT(request, { params }) {
    try {
        const { id } = await params;
        const body = await request.json();
        const { name, email } = body;

        if (!id) {
            return Response.json({ message: "ID is required" }, { status: 400 });
        }

        const connection = await db;

        const [result] = await connection.execute(
            "UPDATE users SET name = ?, email = ? WHERE id = ?",
            [name, email, id]
        );

        return Response.json({
            message: "User updated successfully",
            result
        });

    } catch (error) {
        return Response.json(
            { error: error.message },
            { status: 500 }
        );
    }
}

export async function DELETE(request, { params }) {
    try {
        const { id } = await params;

        if (!id) {
            return Response.json({ message: "ID is required" }, { status: 400 });
        }

        const connection = await db;

        const [result] = await connection.execute(
            "DELETE FROM users WHERE id = ?",
            [id]
        );

        return Response.json({
            message: "User deleted successfully",
            result
        });

    } catch (error) {
        return Response.json(
            { error: error.message },
            { status: 500 }
        );
    }
}