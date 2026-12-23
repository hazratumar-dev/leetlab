import { app } from "../backend/src/app.js";
import { connectDB } from "../backend/src/db/db.js";

let dbReady;

export default async function handler(req, res) {
    dbReady ??= connectDB();
    await dbReady;
    return app(req, res);
}
