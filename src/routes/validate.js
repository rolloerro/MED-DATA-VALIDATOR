import validatePatient from "../services/validatePatient.js";
import validateSnils from "../services/validateSnils.js";
import validatePolicy from "../services/validatePolicy.js";
import validateLab from "../services/validateLab.js";

export default async function (app) {

  app.post("/", async (req) => {
    const { patient, snils, policy, labs } = req.body;

    return {
      status: "ok",
      results: {
        patient: patient ? validatePatient(patient) : null,
        snils: snils ? validateSnils(snils) : null,
        policy: policy ? validatePolicy(policy) : null,
        labs: labs ? validateLab(labs) : null
      }
    };
  });

}
