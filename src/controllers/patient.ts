import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function getAll(req: Request, res: Response) {
  const patients = await prisma.patient.findMany();
  res.json(patients);
}

export async function getById(req: Request, res: Response) {
  const { id } = req.params;
  const patient = await prisma.patient.findUnique({ where: { id } });
  if (!patient) return res.status(404).json({ error: "Not found" });
  res.json(patient);
}

export async function create(req: Request, res: Response) {
  const data = req.body;
  const patient = await prisma.patient.create({ data });
  res.status(201).json(patient);
}

export async function update(req: Request, res: Response) {
  const { id } = req.params;
  const data = req.body;
  const patient = await prisma.patient.update({ where: { id }, data });
  res.json(patient);
}

export async function remove(req: Request, res: Response) {
  const { id } = req.params;
  await prisma.patient.delete({ where: { id } });
  res.status(204).end();
}
