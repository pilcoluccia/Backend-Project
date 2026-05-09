import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore, Timestamp } from 'firebase-admin/firestore';
import { readFileSync } from 'fs';

// ── Init ──────────────────────────────────────────────────────────────────────
const serviceAccount = JSON.parse(readFileSync('./serviceAccount.json', 'utf8'));
initializeApp({ credential: cert(serviceAccount) });
const db = getFirestore();

const now = Timestamp.now();
const date = (y, m, d) => Timestamp.fromDate(new Date(y, m - 1, d));

// ── Data ──────────────────────────────────────────────────────────────────────

const units = [
  { id: 'ICT305', code: 'ICT305', name: 'Topics in IT',           lecturerId: 'lecturer_001', lecturerName: 'Dr. Smith', description: 'Emerging topics in information technology and systems.',          credits: 3, semester: 'Semester 1 2025', maxStudents: 30, createdAt: now },
  { id: 'ICT306', code: 'ICT306', name: 'Network Security',       lecturerId: 'lecturer_001', lecturerName: 'Dr. Smith', description: 'Fundamentals of cybersecurity and network protection.',          credits: 3, semester: 'Semester 1 2025', maxStudents: 25, createdAt: now },
  { id: 'ICT307', code: 'ICT307', name: 'Capstone Project 1',     lecturerId: 'lecturer_001', lecturerName: 'Dr. Smith', description: 'First phase of the industry capstone project.',                  credits: 6, semester: 'Semester 1 2025', maxStudents: 20, createdAt: now },
  { id: 'ICT308', code: 'ICT308', name: 'Capstone Project 2',     lecturerId: 'lecturer_001', lecturerName: 'Dr. Smith', description: 'Final phase of the industry capstone project.',                  credits: 6, semester: 'Semester 1 2025', maxStudents: 24, createdAt: now },
  { id: 'ICT309', code: 'ICT309', name: 'IT Project Management',  lecturerId: 'lecturer_001', lecturerName: 'Dr. Smith', description: 'Agile and traditional project management for IT teams.',         credits: 3, semester: 'Semester 1 2025', maxStudents: 28, createdAt: now },
];

// IMPORTANTE: reemplaza STUDENT_UID con el UID real de tu usuario en Firebase Auth
const STUDENT_UID = 'STUDENT_UID';

const users = [
  {
    id: STUDENT_UID,
    uid: STUDENT_UID,
    email: 'pilco.luccia@gmail.com',
    name: 'Lucia Pilco',
    role: 'student',
    studentId: 'S12345',
    program: 'Bachelor of IT',
    year: 3,
    photoUrl: '',
    createdAt: now,
  },
  {
    id: 'lecturer_001',
    uid: 'lecturer_001',
    email: 'dr.smith@cihe.edu.au',
    name: 'Dr. Smith',
    role: 'lecturer',
    department: 'School of IT',
    photoUrl: '',
    createdAt: now,
  },
];

const studentRegistry = [
  {
    id: 'S12345',
    studentId: 'S12345',
    name: 'Lucia Pilco',
    email: 'pilco.luccia@gmail.com',
    program: 'Bachelor of IT',
    year: 3,
    enrolledUnits: ['ICT308', 'ICT307', 'ICT305'],
    active: true,
  },
];

const enrollments = [
  { id: 'S12345_ICT308', studentId: 'S12345', unitId: 'ICT308', unitCode: 'ICT308', enrolledAt: now, status: 'active' },
  { id: 'S12345_ICT307', studentId: 'S12345', unitId: 'ICT307', unitCode: 'ICT307', enrolledAt: now, status: 'active' },
  { id: 'S12345_ICT305', studentId: 'S12345', unitId: 'ICT305', unitCode: 'ICT305', enrolledAt: now, status: 'active' },
];

const tasks = [
  { id: 't1', title: 'Flutter UI Implementation',    description: 'Build the main screens of the mobile app',                          subject: 'ICT308', status: 'In Progress', priority: 'High',   estimatedHours: 8, completedHours: 3, dueDate: date(2025,5,20), assignedTo: 'S12345', createdBy: 'lecturer_001', createdAt: now },
  { id: 't2', title: 'Database Design',              description: 'Design Firestore schema for the application',                        subject: 'ICT308', status: 'Done',        priority: 'High',   estimatedHours: 4, completedHours: 4, dueDate: date(2025,5,10), assignedTo: 'S12345', createdBy: 'lecturer_001', createdAt: now },
  { id: 't3', title: 'Requirements Analysis',        description: 'Document functional and non-functional requirements',                 subject: 'ICT308', status: 'Done',        priority: 'Medium', estimatedHours: 3, completedHours: 3, dueDate: date(2025,4,30), assignedTo: 'S12345', createdBy: 'lecturer_001', createdAt: now },
  { id: 't4', title: 'Testing & QA',                 description: 'Write and run unit and integration tests',                           subject: 'ICT308', status: 'To Do',       priority: 'Medium', estimatedHours: 5, completedHours: 0, dueDate: date(2025,5,28), assignedTo: 'S12345', createdBy: 'lecturer_001', createdAt: now },
  { id: 't5', title: 'Final Presentation Slides',    description: 'Prepare slides for the capstone final presentation',                  subject: 'ICT308', status: 'To Do',       priority: 'High',   estimatedHours: 4, completedHours: 0, dueDate: date(2025,6, 1), assignedTo: 'S12345', createdBy: 'lecturer_001', createdAt: now },
  { id: 't6', title: 'Capstone Report Draft',        description: 'Write the first draft of the capstone report',                       subject: 'ICT307', status: 'In Progress', priority: 'High',   estimatedHours: 6, completedHours: 2, dueDate: date(2025,5,15), assignedTo: 'S12345', createdBy: 'lecturer_001', createdAt: now },
  { id: 't7', title: 'Literature Review',            description: 'Review 10 academic papers related to the project topic',             subject: 'ICT307', status: 'Done',        priority: 'Medium', estimatedHours: 3, completedHours: 3, dueDate: date(2025,4,20), assignedTo: 'S12345', createdBy: 'lecturer_001', createdAt: now },
  { id: 't8', title: 'Network Security Lab Report',  description: 'Complete the lab report for the firewall configuration exercise',    subject: 'ICT305', status: 'To Do',       priority: 'Low',    estimatedHours: 2, completedHours: 0, dueDate: date(2025,5, 5), assignedTo: 'S12345', createdBy: 'lecturer_001', createdAt: now },
];

const groups = [
  {
    id: 'group_ict308',
    name: 'Team Alpha',
    unitId: 'ICT308',
    unitCode: 'ICT308',
    createdAt: now,
    members: [
      { userId: 'S12345', name: 'Lucia Pilco',   role: 'Leader', joinedAt: now },
      { userId: 'S12346', name: 'Carlos Mendez', role: 'Member', joinedAt: now },
      { userId: 'S12347', name: 'Aisha Patel',   role: 'Member', joinedAt: now },
    ],
  },
  {
    id: 'group_ict307',
    name: 'Team Beta',
    unitId: 'ICT307',
    unitCode: 'ICT307',
    createdAt: now,
    members: [
      { userId: 'S12345', name: 'Lucia Pilco', role: 'Member', joinedAt: now },
      { userId: 'S12348', name: 'James Wu',    role: 'Leader', joinedAt: now },
    ],
  },
  {
    id: 'group_ict305',
    name: 'Team Gamma',
    unitId: 'ICT305',
    unitCode: 'ICT305',
    createdAt: now,
    members: [
      { userId: 'S12345', name: 'Lucia Pilco',  role: 'Member', joinedAt: now },
      { userId: 'S12349', name: 'Maria Santos', role: 'Leader', joinedAt: now },
    ],
  },
];

const messages = [
  { id: 'msg001', groupId: 'group_ict308', senderId: 'S12346', senderName: 'Carlos Mendez', text: 'Hey team, have you started the UI yet?',          timestamp: Timestamp.fromDate(new Date(2025, 3, 18, 10, 0)) },
  { id: 'msg002', groupId: 'group_ict308', senderId: 'S12345', senderName: 'Lucia Pilco',   text: "Yes! I'm working on the dashboard screen now",    timestamp: Timestamp.fromDate(new Date(2025, 3, 18, 10, 5)) },
  { id: 'msg003', groupId: 'group_ict308', senderId: 'S12347', senderName: 'Aisha Patel',   text: 'I finished the database design task ✓',            timestamp: Timestamp.fromDate(new Date(2025, 3, 18, 10, 10)) },
];

const notifications = [
  { id: 'notif001', userId: 'S12345', title: 'Task Due Soon', body: 'Flutter UI Implementation is due in 2 days', type: 'deadline', read: false, taskId:  't1',            createdAt: now },
  { id: 'notif002', userId: 'S12345', title: 'New Message',   body: 'Carlos Mendez sent a message in Team Alpha', type: 'chat',     read: true,  groupId: 'group_ict308', createdAt: now },
];

// ── Seed function ─────────────────────────────────────────────────────────────

async function seedCollection(name, docs, idField = 'id') {
  const batch = db.batch();
  for (const doc of docs) {
    const { id, ...data } = doc;
    batch.set(db.collection(name).doc(doc[idField]), data);
  }
  await batch.commit();
  console.log(`✓ ${name} — ${docs.length} documents`);
}

async function seedGroups() {
  for (const group of groups) {
    const { members, ...groupData } = group;
    await db.collection('groups').doc(group.id).set(groupData);
    const batch = db.batch();
    for (const member of members) {
      batch.set(
        db.collection('groups').doc(group.id).collection('members').doc(member.userId),
        member
      );
    }
    await batch.commit();
  }
  const totalMembers = groups.reduce((s, g) => s + g.members.length, 0);
  console.log(`✓ groups — ${groups.length} groups, ${totalMembers} members`);
}

async function main() {
  console.log('🌱 Seeding Firestore...\n');
  await seedCollection('units', units);
  await seedCollection('users', users);
  await seedCollection('student_registry', studentRegistry);
  await seedCollection('enrollments', enrollments);
  await seedCollection('tasks', tasks);
  await seedGroups();
  await seedCollection('messages', messages);
  await seedCollection('notifications', notifications);
  console.log('\n✅ Done! All data seeded successfully.');
}

main().catch(console.error);
