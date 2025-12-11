const { db, initDb } = require('./db');

const seedTasks = [
  'Learn React Basics',
  'Complete Backend API',
  'Study SQLite',
  'Build Todo UI',
  'Push code to GitHub',
];

const seedDatabase = () => {
  initDb();

  db.serialize(() => {
    db.all('SELECT COUNT(*) as count FROM tasks', [], (err, rows) => {
      if (err) {
        console.error('Error checking existing tasks', err.message);
        process.exit(1);
      }

      const count = rows[0]?.count || 0;
      if (count > 0) {
        console.log('Tasks already seeded, skipping seed.');
        return;
      }

      const stmt = db.prepare('INSERT INTO tasks (title, completed, createdAt) VALUES (?, 0, datetime(\'now\'))');

      seedTasks.forEach((title) => {
        stmt.run(title, (err) => {
          if (err) {
            console.error('Error seeding task', title, err.message);
          }
        });
      });

      stmt.finalize((err) => {
        if (err) {
          console.error('Error finalizing seed statement', err.message);
        } else {
          console.log('Seeding completed.');
        }
      });
    });
  });
};

seedDatabase();

module.exports = { seedDatabase };
