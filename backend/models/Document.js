const sql = require("../config/database");

class Document {
  static async create(data) {
    const rows = await sql`
      INSERT INTO documents (filename, size, created_at)
      VALUES (${data.filename}, ${data.size}, NOW())
      RETURNING *
    `;
    return rows[0];
  }

  static async findAll() {
    const rows = await sql`
      SELECT * FROM documents ORDER BY created_at DESC
    `;
    return rows;
  }

  static async findById(id) {
    const rows = await sql`
      SELECT * FROM documents WHERE id = ${id}
    `;
    return rows[0];
  }

  static async delete(id) {
    const rows = await sql`
      DELETE FROM documents WHERE id = ${id} 
      RETURNING *
    `;
    return rows[0];
  }
}

module.exports = Document;
