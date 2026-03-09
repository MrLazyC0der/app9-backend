import { syncTables } from "./DB/connection.js";
import { postRouter, userRouter, commentRouter} from "./modules/index.js";
const bootstrap = (app , express ) => {
    
    app.use(express.json());
    syncTables();
    app.use("/users" , userRouter);
    app.use("/posts" , postRouter);
    app.use("/comments" , commentRouter);

}

export default bootstrap;