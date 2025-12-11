import express from "express";
import validatePolicy from "./services/validatePolicy.js";
import validateLab from "./services/validateLab.js";
import { normalizeFullName } from "./utils/formatName.js";

const app = express();
app.use(express.json());

app.post("/validate", (req, res) => {
  const { name, policy, labs } = req.body;

  const result = {
    name: name ? normalizeFullName(name) : null,
    policy: validatePolicy(policy),
    labs: validateLab(labs),
  };

  res.json(result);
});

const PORT = process.env.PORT || 3002;
app.listen(PORT, () => {
  console.log(`🚀 MED-DATA-VALIDATOR running on :${PORT}`);
});
