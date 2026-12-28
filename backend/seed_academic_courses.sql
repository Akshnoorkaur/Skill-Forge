-- Optional SQL seed script for Railway MySQL
-- Adds Class 10th–12th essential academic courses to the courses table
-- Note: The SkillForge frontend already bundles full interactive chapters &
-- revision notes for all of these subjects automatically.

INSERT INTO courses (course_name, category, description, total_lessons)
VALUES
  ('Physics (Class 10–12)', 'Science (10th–12th)', 'Master Mechanics, Electricity, Magnetism, Optics, and Modern Physics with formula sheets and solved examples.', 4),
  ('Chemistry (Class 10–12)', 'Science (10th–12th)', 'Concise notes for Physical, Inorganic, and Organic Chemistry covering reactions, periodic trends, and acids/bases.', 4),
  ('Biology (Class 10–12)', 'Science (10th–12th)', 'Crisp revision notes for Cell Biology, Genetics, Human Physiology, Ecology, and Biotechnology.', 4),
  ('Mathematics (Class 10–12)', 'Mathematics', 'Essential board math notes covering Algebra, Trigonometry, Calculus, and Probability.', 4),
  ('English (Class 10–12)', 'Languages', 'Grammar mastery, reading comprehension tactics, formal writing templates, and literature analysis.', 3),
  ('Economics & Business (10–12)', 'Commerce & Humanities', 'Clear notes on Microeconomics, Demand & Supply, Macroeconomics (GDP & Banking), and Management.', 3),
  ('History & Civics (10–12)', 'Commerce & Humanities', 'Structured timelines for Modern History, Indian Freedom Movement, Constitutional Rights, and Global History.', 3);
