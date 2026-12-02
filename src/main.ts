import {app} from "./app.js";
import {checkDatabase, getOrigin} from "./db.js";

async function startApp() {
    const port = 3000;

    try {
        getOrigin();
        await checkDatabase();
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
