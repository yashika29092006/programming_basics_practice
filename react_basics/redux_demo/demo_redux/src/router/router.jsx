import { createBrowserRouter } from "react-router-dom";
import mainRouter from "./mainRouter";//private ui
import authRouter from "./authRouter";//public ui

const router = createBrowserRouter([authRouter, mainRouter]);

export default router;