import { Router } from "express";
import * as EasterEggController from './../controllers/easterEggsControllers.js'

const router = Router();

router.get("/", EasterEggController.listarTodos);

export default router;