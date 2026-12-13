import dotenv from "dotenv";
import bcrypt from "bcrypt";
import pool from "../config/database";

dotenv.config();

const createAdmin = async () => {
    try {
        const full_name = "TechKhoj Admin";
        const email = "admin@gmail.com";
        const phone = "9701234597";
        const password = "admin123";

        const existingAdmin = await pool.query(
            "SELECT id FROM users WHERE email = $1",
            [email]
        );

        if (existingAdmin.rows.length > 0) {
            console.log("Admin account already exists.");
            return;
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await pool.query(
            `INSERT INTO users
            (full_name, email, phone, password_hash, role)
            VALUES ($1, $2, $3, $4, $5)`,
            [full_name, email, phone, hashedPassword, "admin"]
        );

        console.log("Admin account created successfully.");

    } catch (error) {
        console.error("Error creating admin:", error);
    } finally {
        await pool.end();
    }
};

createAdmin();