const db = require("../config/db");

const Personal = {
  async crear(datos) {
    const sql = `
      INSERT INTO personal
        (nombre, edad, ciudad, telefono, sexo, email, fechanac, salario, profesion)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    const valores = [
      datos.nombre,
      datos.edad,
      datos.ciudad,
      datos.telefono,
      datos.sexo,
      datos.email,
      datos.fechanac,
      datos.salario,
      datos.profesion
    ];
    const [resultado] = await db.execute(sql, valores);
    return resultado.insertId;
  },

  async listar() {
    const sql = `
      SELECT codigo, nombre, edad, ciudad, telefono, sexo, email, fechanac, salario, profesion
      FROM personal
      ORDER BY codigo DESC
    `;
    const [filas] = await db.execute(sql);
    return filas;
  }
};

module.exports = Personal;