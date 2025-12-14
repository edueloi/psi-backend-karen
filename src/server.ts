import { app } from "./app.js";

const PORT = process.env.PORT ? Number(process.env.PORT) : 8484;

app.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}`);
});
