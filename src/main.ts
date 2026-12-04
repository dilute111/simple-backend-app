import {app} from "./app.js";
import {prisma} from "./db.js";

async function startApp() {
    const port = 3000;

    try {
        await prisma.$connect()
        console.log("database connected");
        app.listen(port, () => {
            console.log(`http://localhost:${port}`);
        });
    } catch (error: unknown) {
        console.error("database connection failed");
        console.error(error);
    }
}

startApp();
