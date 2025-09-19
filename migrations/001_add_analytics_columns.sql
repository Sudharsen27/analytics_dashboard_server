-- Add analytics columns
ALTER TABLE appointments
  ADD COLUMN scheduled_at TIMESTAMP WITH TIME ZONE,
  ADD COLUMN consult_duration INT,
  ADD COLUMN feedback_rating INT;

CREATE INDEX IF NOT EXISTS idx_appointments_scheduled_at ON appointments (scheduled_at);
CREATE INDEX IF NOT EXISTS idx_appointments_doctor_id ON appointments (doctor_id);
CREATE INDEX IF NOT EXISTS idx_appointments_patient_id ON appointments (patient_id);
