import InscripcionesModel from "../models/inscripciones.model.js";


class InscripcionesController {
    static async getByStudentId (req, res) {
        try {
            const { student_id } = req.params;

            const student = await InscripcionesModel.getInscripcionByStudentId(student_id);

           

            res.status(201).json(student);

        } catch (error) {
            res.status(400).json({ error: error.message });
            
        }
    }
}


export default InscripcionesController