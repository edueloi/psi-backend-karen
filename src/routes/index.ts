import { Router } from "express";
import patientRoutes from "./patient.js";

const router = Router();

router.use("/patients", patientRoutes);

export default router;
