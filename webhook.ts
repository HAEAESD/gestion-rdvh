import { Router } from "express";
import { validateAndNormalize } from "../ai/form_ai.js";
import { createAppointment } from "../services/appointments.js";
const r = Router();

r.post("/api/webhook/form-response", async (req, res, next) => {
  try {
    if (req.body?.website) return res.json({ ok: true });
    const v = validateAndNormalize(req.body);
    const created = await createAppointment({
      full_name: v.full_name, phone: v.phone, address: v.address, city: v.city, appt_at: v.appt_at, comments: v.comments
    });
    res.json({ ok: true, id: created.id });
  } catch (e:any) { next(e); }
});

export default r;