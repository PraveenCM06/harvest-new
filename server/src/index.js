import {env} from './config/env.js'
import {connectDb} from './config/db.js'
import {createApp} from './app.js'
import {seedDemo} from './seed/demoData.js'
import {Mill} from './models/index.js'

async function main(){
    const {inMemory} = await connectDb();
    if(inMemory || !(await Mill.exists({}))){
        console.log("DB is empty, adding dumy data now");
        await seedDemo();
    }
    const app = createApp();
    app.listen(env.port, ()=> console.log(`Api listeining on localhost port ${env.port}`))
}

main().catch((err)=>{
    console.log("failed to start server:", err);
    process.exit(1);
});