import { Router } from "express";

const routes = Router();

routes.get("/", (req, res) => {
  res.json({ message: "API Euro Society running" });
});

export default routes;