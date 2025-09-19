import * as service from '../services/analyticsService.js';

export async function appointmentsHeatmap(req, res) {
  try {
    const { start, end } = req.query;
    const rows = await service.getAppointmentsHeatmap(start, end);
    res.json({ data: rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
}

export async function doctorPerformance(req, res) {
  try {
    const { start, end } = req.query;
    const rows = await service.getDoctorPerformance(start, end);
    res.json({ data: rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
}

export async function patientChurn(req, res) {
  try {
    const { start, end } = req.query;
    const data = await service.getPatientChurn(start, end);
    res.json({ data });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
}
