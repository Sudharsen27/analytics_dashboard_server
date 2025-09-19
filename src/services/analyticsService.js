import pool from '../db.js';

export async function getAppointmentsHeatmap(startDate, endDate) {
  const from = startDate || '1970-01-01';
  const to = endDate || new Date().toISOString();
  const q = `
    SELECT
      EXTRACT(DOW FROM scheduled_at)::int AS day_of_week,
      EXTRACT(HOUR FROM scheduled_at)::int AS hour,
      COUNT(*)::int AS total
    FROM appointments
    WHERE scheduled_at BETWEEN $1::timestamptz AND $2::timestamptz
    GROUP BY day_of_week, hour
    ORDER BY day_of_week, hour;
  `;
  const { rows } = await pool.query(q, [from, to]);
  return rows;
}

export async function getDoctorPerformance(startDate, endDate) {
  const from = startDate || '1970-01-01';
  const to = endDate || new Date().toISOString();
  const q = `
    SELECT
      d.id as doctor_id,
      d.name as doctor_name,
      COUNT(a.*)::int as total_appointments,
      ROUND(AVG(a.consult_duration)::numeric, 2) as avg_consult_duration,
      ROUND(AVG(a.feedback_rating)::numeric, 2) as avg_rating
    FROM appointments a
    JOIN doctors d ON a.doctor_id = d.id
    WHERE a.scheduled_at BETWEEN $1::timestamptz AND $2::timestamptz
    GROUP BY d.id, d.name
    ORDER BY total_appointments DESC;
  `;
  const { rows } = await pool.query(q, [from, to]);
  return rows;
}

export async function getPatientChurn(startDate, endDate) {
  const to = endDate || new Date().toISOString();
  const fromParam = startDate || new Date(Date.now() - 180 * 24 * 3600 * 1000).toISOString();

  const qTotal = `
    SELECT COUNT(DISTINCT patient_id)::int AS total_patients
    FROM appointments
    WHERE scheduled_at BETWEEN $1::timestamptz AND $2::timestamptz;
  `;

  const qSingle = `
    SELECT COUNT(*)::int AS single_booking_patients
    FROM (
      SELECT patient_id, COUNT(*) as cnt
      FROM appointments
      WHERE scheduled_at BETWEEN $1::timestamptz AND $2::timestamptz
      GROUP BY patient_id
      HAVING COUNT(*) = 1
    ) t;
  `;

  const [{ rows: totalRows }, { rows: singleRows }] = await Promise.all([
    pool.query(qTotal, [fromParam, to]),
    pool.query(qSingle, [fromParam, to])
  ]);

  const total = totalRows[0]?.total_patients || 0;
  const single = singleRows[0]?.single_booking_patients || 0;
  const churn_rate = total === 0 ? 0 : +(single / total * 100).toFixed(2);

  return { total, single, churn_rate };
}
