DO $$
DECLARE
  v_lecturer_id UUID;
  v_tchoden_id  UUID;
  v_lucia_id    UUID;
  v_willy_id    UUID;
  v_cs101_id    UUID;
  v_cs201_id    UUID;
  v_group1_id   UUID;
  v_group2_id   UUID;
BEGIN

  -- USERS
  INSERT INTO "user" (id, uid, email, name, role, student_id, program, year, department, created_at)
  VALUES (gen_random_uuid(), 'QLSN4t2Jx9cxuW4frYd3Ymu4l9e2', 'lecturer@cihe.edu', 'Dr. James Chen', 'lecturer', NULL, NULL, NULL, 'Computer Science', NOW())
  ON CONFLICT (uid) DO NOTHING;

  INSERT INTO "user" (id, uid, email, name, role, student_id, program, year, department, created_at)
  VALUES (gen_random_uuid(), 'QUdqodUMlrerpO63PPLYnq09YYu2', 'tchoden145@gmail.com', 'Tchoden Dorji', 'student', 'STU001', 'Computer Science', 2, 'Computer Science', NOW())
  ON CONFLICT (uid) DO NOTHING;

  INSERT INTO "user" (id, uid, email, name, role, student_id, program, year, department, created_at)
  VALUES (gen_random_uuid(), 'uGLhCbc7yJT7q5SG6xBX8xYu4oD2', 'pilco.luccia@gmail.com', 'Lucia Pilco', 'student', 'STU002', 'Computer Science', 2, 'Computer Science', NOW())
  ON CONFLICT (uid) DO NOTHING;

  INSERT INTO "user" (id, uid, email, name, role, student_id, program, year, department, created_at)
  VALUES (gen_random_uuid(), 'AJUYOK3z3ySQZN0ON5nWaFPhkaZ2', 'willy.toys14@gmail.com', 'Willy Torres', 'student', 'STU003', 'Information Technology', 1, 'Information Technology', NOW())
  ON CONFLICT (uid) DO NOTHING;

  SELECT id INTO v_lecturer_id FROM "user" WHERE uid = 'QLSN4t2Jx9cxuW4frYd3Ymu4l9e2';
  SELECT id INTO v_tchoden_id  FROM "user" WHERE uid = 'QUdqodUMlrerpO63PPLYnq09YYu2';
  SELECT id INTO v_lucia_id    FROM "user" WHERE uid = 'uGLhCbc7yJT7q5SG6xBX8xYu4oD2';
  SELECT id INTO v_willy_id    FROM "user" WHERE uid = 'AJUYOK3z3ySQZN0ON5nWaFPhkaZ2';

  -- UNITS
  INSERT INTO unit (id, code, name, lecturer_id, credits, semester, max_students, description, created_at)
  VALUES (gen_random_uuid(), 'CS101', 'Introduction to Programming', v_lecturer_id, 3, 'Semester 1 2026', 30, 'Fundamentals of programming using Python.', NOW())
  ON CONFLICT (code) DO NOTHING;

  INSERT INTO unit (id, code, name, lecturer_id, credits, semester, max_students, description, created_at)
  VALUES (gen_random_uuid(), 'CS201', 'Database Systems', v_lecturer_id, 3, 'Semester 1 2026', 25, 'Relational databases, SQL, and ER modelling.', NOW())
  ON CONFLICT (code) DO NOTHING;

  SELECT id INTO v_cs101_id FROM unit WHERE code = 'CS101';
  SELECT id INTO v_cs201_id FROM unit WHERE code = 'CS201';

  -- ENROLLMENTS
  INSERT INTO enrollment (student_id, unit_id, status, enrolled_at)
  VALUES
    (v_tchoden_id, v_cs101_id, 'active', NOW()),
    (v_tchoden_id, v_cs201_id, 'active', NOW()),
    (v_lucia_id,   v_cs101_id, 'active', NOW()),
    (v_lucia_id,   v_cs201_id, 'active', NOW()),
    (v_willy_id,   v_cs101_id, 'active', NOW()),
    (v_willy_id,   v_cs201_id, 'active', NOW())
  ON CONFLICT DO NOTHING;

  -- TASKS - Tchoden
  INSERT INTO task (id, title, description, status, priority, due_date, estimated_hours, completed_hours, assigned_to_id, created_by_id, unit_id, created_at)
  VALUES
    (gen_random_uuid(), 'Python Variables Quiz', 'Complete the online quiz on variables and data types.', 'Pending', 'High', NOW() + INTERVAL '7 days', 2.0, 0.0, v_tchoden_id, v_lecturer_id, v_cs101_id, NOW()),
    (gen_random_uuid(), 'Lab 1: Hello World', 'Write your first Python program and submit via the portal.', 'Done', 'Medium', NOW() - INTERVAL '3 days', 1.5, 1.5, v_tchoden_id, v_lecturer_id, v_cs101_id, NOW()),
    (gen_random_uuid(), 'ER Diagram Assignment', 'Design an ER diagram for a library management system.', 'In Progress', 'High', NOW() + INTERVAL '10 days', 4.0, 1.5, v_tchoden_id, v_lecturer_id, v_cs201_id, NOW());

  -- TASKS - Lucia
  INSERT INTO task (id, title, description, status, priority, due_date, estimated_hours, completed_hours, assigned_to_id, created_by_id, unit_id, created_at)
  VALUES
    (gen_random_uuid(), 'Python Variables Quiz', 'Complete the online quiz on variables and data types.', 'In Progress', 'High', NOW() + INTERVAL '7 days', 2.0, 0.5, v_lucia_id, v_lecturer_id, v_cs101_id, NOW()),
    (gen_random_uuid(), 'Lab 1: Hello World', 'Write your first Python program and submit via the portal.', 'Done', 'Medium', NOW() - INTERVAL '3 days', 1.5, 1.5, v_lucia_id, v_lecturer_id, v_cs101_id, NOW()),
    (gen_random_uuid(), 'SQL Queries Lab', 'Write SQL SELECT, JOIN and GROUP BY queries for the given scenario.', 'Pending', 'High', NOW() + INTERVAL '14 days', 3.0, 0.0, v_lucia_id, v_lecturer_id, v_cs201_id, NOW());

  -- TASKS - Willy
  INSERT INTO task (id, title, description, status, priority, due_date, estimated_hours, completed_hours, assigned_to_id, created_by_id, unit_id, created_at)
  VALUES
    (gen_random_uuid(), 'Python Variables Quiz', 'Complete the online quiz on variables and data types.', 'Pending', 'High', NOW() + INTERVAL '7 days', 2.0, 0.0, v_willy_id, v_lecturer_id, v_cs101_id, NOW()),
    (gen_random_uuid(), 'ER Diagram Assignment', 'Design an ER diagram for a library management system.', 'In Progress', 'High', NOW() + INTERVAL '10 days', 4.0, 2.0, v_willy_id, v_lecturer_id, v_cs201_id, NOW()),
    (gen_random_uuid(), 'SQL Queries Lab', 'Write SQL SELECT, JOIN and GROUP BY queries for the given scenario.', 'Pending', 'Medium', NOW() + INTERVAL '14 days', 3.0, 0.0, v_willy_id, v_lecturer_id, v_cs201_id, NOW());

  -- GROUPS
  INSERT INTO "group" (id, name, unit_id, created_at)
  VALUES (gen_random_uuid(), 'CS101 Study Group', v_cs101_id, NOW())
  RETURNING id INTO v_group1_id;

  INSERT INTO "group" (id, name, unit_id, created_at)
  VALUES (gen_random_uuid(), 'CS201 Study Group', v_cs201_id, NOW())
  RETURNING id INTO v_group2_id;

  -- GROUP MEMBERS
  INSERT INTO group_member (group_id, user_id, role, joined_at)
  VALUES
    (v_group1_id, v_lecturer_id, 'admin',  NOW()),
    (v_group1_id, v_tchoden_id,  'member', NOW()),
    (v_group1_id, v_lucia_id,    'member', NOW()),
    (v_group1_id, v_willy_id,    'member', NOW()),
    (v_group2_id, v_lecturer_id, 'admin',  NOW()),
    (v_group2_id, v_tchoden_id,  'member', NOW()),
    (v_group2_id, v_lucia_id,    'member', NOW()),
    (v_group2_id, v_willy_id,    'member', NOW())
  ON CONFLICT DO NOTHING;

  -- MESSAGES
  INSERT INTO message (id, group_id, sender_id, text, "timestamp")
  VALUES
    (gen_random_uuid(), v_group1_id, v_lecturer_id, 'Welcome to CS101! Please complete Lab 1 before Friday.', NOW() - INTERVAL '2 days'),
    (gen_random_uuid(), v_group1_id, v_tchoden_id,  'Got it, thanks Dr. Chen!', NOW() - INTERVAL '2 days' + INTERVAL '10 minutes'),
    (gen_random_uuid(), v_group1_id, v_lucia_id,    'Is the quiz open yet?', NOW() - INTERVAL '1 day'),
    (gen_random_uuid(), v_group1_id, v_lecturer_id, 'Yes, the quiz is now open on the portal.', NOW() - INTERVAL '23 hours'),
    (gen_random_uuid(), v_group1_id, v_willy_id,    'Can we form study pairs for Lab 1?', NOW() - INTERVAL '20 hours'),
    (gen_random_uuid(), v_group2_id, v_lecturer_id, 'Welcome to CS201. The ER diagram assignment is due in 10 days.', NOW() - INTERVAL '1 day'),
    (gen_random_uuid(), v_group2_id, v_willy_id,    'Can we use draw.io for the ER diagram?', NOW() - INTERVAL '20 hours'),
    (gen_random_uuid(), v_group2_id, v_lecturer_id, 'Yes, any diagramming tool is fine.', NOW() - INTERVAL '19 hours'),
    (gen_random_uuid(), v_group2_id, v_lucia_id,    'Thanks! Starting mine tonight.', NOW() - INTERVAL '18 hours');

  -- NOTIFICATIONS
  INSERT INTO notification (id, user_id, title, body, type, read, created_at)
  VALUES
    (gen_random_uuid(), v_tchoden_id, 'New Task Assigned', 'Python Variables Quiz is due in 7 days.', 'task', false, NOW() - INTERVAL '1 day'),
    (gen_random_uuid(), v_tchoden_id, 'New Message', 'Dr. James Chen posted in CS101 Study Group.', 'message', true, NOW() - INTERVAL '2 days'),
    (gen_random_uuid(), v_lucia_id,   'New Task Assigned', 'SQL Queries Lab has been assigned to you.', 'task', false, NOW() - INTERVAL '1 day'),
    (gen_random_uuid(), v_lucia_id,   'New Message', 'Dr. James Chen posted in CS201 Study Group.', 'message', false, NOW() - INTERVAL '1 day'),
    (gen_random_uuid(), v_willy_id,   'New Task Assigned', 'Python Variables Quiz is due in 7 days.', 'task', false, NOW() - INTERVAL '1 day'),
    (gen_random_uuid(), v_willy_id,   'Task Reminder', 'ER Diagram Assignment is due in 10 days.', 'task', false, NOW() - INTERVAL '12 hours');

END $$;
