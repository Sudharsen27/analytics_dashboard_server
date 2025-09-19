-- Seed sample doctors, patients and appointments (adjust table/column names as needed)
INSERT INTO doctors (id, name) VALUES (1, 'Dr. Ravi'), (2, 'Dr. Meera');
INSERT INTO patients (id, name) VALUES (1, 'Kumar'), (2, 'Anita'), (3, 'Rahul');

INSERT INTO appointments (patient_id, doctor_id, scheduled_at, consult_duration, feedback_rating, status)
VALUES
 (1, 1, now() - interval '3 days' + interval '09 hours', 15, 5, 'completed'),
 (2, 1, now() - interval '2 days' + interval '10 hours', 30, 4, 'completed'),
 (3, 2, now() - interval '10 days' + interval '14 hours', 20, 4, 'completed');
