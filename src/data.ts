export const SUBJECTS = [
  'Physics',
  'Chemistry',
  'Mathematics',
  'Biology',
  'Computer Science',
  'English',
  'History',
  'Geography',
  'Economics',
  'Business Studies'
];

export const CLASS_LEVELS = [
  'Class 9',
  'Class 10',
  'Class 11',
  'Class 12',
  'College 1st Year',
  'College 2nd Year',
  'College 3rd Year',
  'College 4th Year'
];

export const MOCK_NOTES = [
  {
    id: 'n1',
    title: 'Class 12 Physics Notes - Electrostatics',
    subject: 'Physics',
    classLevel: 'Class 12',
    uploadedBy: 'Rohit Sharma',
    fileUrl: '#',
    downloads: 120,
    createdAt: '2026-05-30',
    description: 'Complete handwritten notes for UP board and CBSE board students.',
    tags: ['electrostatics', 'physics', '12th']
  },
  {
    id: 'n2',
    title: 'Organic Chemistry Reactions',
    subject: 'Chemistry',
    classLevel: 'Class 12',
    uploadedBy: 'Anjali Verma',
    fileUrl: '#',
    downloads: 345,
    createdAt: '2026-05-28',
    description: 'All name reactions in one place. Best for quick revision.',
    tags: ['organic', 'chemistry', 'reactions']
  },
  {
    id: 'n3',
    title: 'Data Structures and Algorithms - Core',
    subject: 'Computer Science',
    classLevel: 'College 2nd Year',
    uploadedBy: 'Vikash Kumar',
    fileUrl: '#',
    downloads: 890,
    createdAt: '2026-05-15',
    description: 'B.Tech CSE DSA notes focusing on trees and graphs.',
    tags: ['dsa', 'btech', 'cse', 'trees']
  },
  {
    id: 'n4',
    title: 'Calculus Part 1',
    subject: 'Mathematics',
    classLevel: 'Class 11',
    uploadedBy: 'Priya Singh',
    fileUrl: '#',
    downloads: 50,
    createdAt: '2026-05-31',
    description: 'Limits and derivatives basics with solved examples.',
    tags: ['calculus', 'maths', 'limits']
  }
];

export const MOCK_USER = {
  id: 'u1',
  name: 'Rahul Student',
  email: 'rahul.s@example.com',
  role: 'student',
  uploadedNotesCount: 2
};
