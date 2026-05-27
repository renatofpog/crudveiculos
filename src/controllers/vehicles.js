import { openDatabase } from "../database.js";

// ==================== LIST ====================
export const listVehicles = async (request, response) => {
  let db;
  try {
    db = await openDatabase();
    const vehicles = await db.all(`
        SELECT * FROM vehicles    
    `);
    
    return response.status(200).json(vehicles);
  } catch (error) {
    console.error("Erro ao listar veículos:", error);
    return response.status(500).json({ message: "Erro ao listar veículos!" });
  } finally {
    if (db) await db.close(); 
  }
};

// ==================== CREATE ====================
export const createVehicles = async (request, response) => {
  let db;
  try {
    const { model, label, year } = request.body;

    if (!model || !label || !year) {
      return response.status(400).json({
        message: "Todos os campos (model, label, year) são obrigatórios.",
      });
    }

    db = await openDatabase();

    const data = await db.run(
      `
        INSERT INTO vehicles (model, label, year)
        VALUES (?, ?, ?)
      `,
      [model, label, year],
    );

    await db.close();

    return response.status(201).json({
      id: data.lastID,
      model,
      label,
      year,
    });
  } catch (error) {
    if (db) {
      try {
        await db.close();
      } catch (closeError) {
        console.error("Erro ao fechar o banco no catch:", closeError);
      }
    }

    console.error("Erro na rota createVehicles:", error);

    return response.status(500).json({
      message: "Não foi possível cadastrar o seu veículo!",
    });
  }
};

// ==================== DELETE ====================
export const deleteVehicles = async (request, response) => {
  let db;
  try {
    db = await openDatabase();
    const { id } = request.params;

    const result = await db.run("DELETE FROM vehicles WHERE id = ?", [id]);

    if (result.changes === 0) {
      return response.status(404).json({ message: "Veículo não encontrado." });
    }

    return response.json({ message: "Registro deletado com sucesso." });
  } catch (error) {
    console.error(error);
    return response.status(500).json({ message: "Erro ao deletar registro." });
  } finally {
    if (db) await db.close();
  }
};

// ==================== UPDATE ====================
export const updateVehicles = async (request, response) => {
  let db;
  try {
    db = await openDatabase();
    const { id } = request.params;
    const { model, label, year } = request.body;

    const vehicles = await db.get(
      "SELECT * FROM vehicles WHERE id = ?",
      [id],
    );

    if (!vehicles) {
      return response
        .status(404) 
        .json({ message: "Veículo não encontrado." });
    }

    await db.run(
      `UPDATE vehicles 
       SET model = ?, label = ?, year = ?
       WHERE id = ?`, 
      [
        model || vehicles.model,
        label || vehicles.label,
        year || vehicles.year,
        id
      ],
    );

    return response.json({ message: "Veículo atualizado com sucesso!" });
  } catch (error) {
    console.error(error);
    return response.status(500).json({ message: "Erro ao atualizar veículo." });
  } finally {
    if (db) await db.close();
  }
};