const pool = require ('../database')



async function getAllMp() {
  const [rows] = await pool.execute('SELECT * FROM marketing_preferences');
  return rows;
}

// GET all mp
router.get('/', async (req, res) => {
  try {
    const mps = await productService.getAllMp();
    res.json(mps);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});