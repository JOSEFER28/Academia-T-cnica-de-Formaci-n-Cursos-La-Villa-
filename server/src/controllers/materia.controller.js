import Materia from "../models/materia.model.js";

class MateriaController  {
  static async getAll(req, res) {
    try {
      const materias = await Materia.getAll();
      res.json(materias);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  static async getById(req, res) {
    try {
      const { id } = req.params;
      const materia = await Materia.getById(id);
      
      if (!materia) {
        return res.status(404).json({ message: 'Materia no encontrada' });
      }
      
      res.json(materia);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  static async create(req, res) {
    try {
      const materiaData = req.body;
      const nuevaMateria = await Materia.create(materiaData);
      res.status(201).json(nuevaMateria);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  static async update(req, res) {
    try {
      const { id } = req.params;
      const materiaData = req.body;
      
      const materiaActualizada = await Materia.update(id, materiaData);
      
      if (!materiaActualizada) {
        return res.status(404).json({ message: 'Materia no encontrada' });
      }
      
      res.json(materiaActualizada);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  static async delete(req, res) {
    try {
      const { id } = req.params;
      await Materia.delete(id);
      res.status(204).end();
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  static async getByCursoId(req, res) {
    try {
      const { cursoId } = req.params;
      const materias = await Materia.getByCursoId(cursoId);
      res.json(materias);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
};


export default MateriaController;

