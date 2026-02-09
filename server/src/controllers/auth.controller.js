import UserModel from "../models/users.model.js"

export const register = async (req, res) => {
  try {
    const { name, email, password, id_rol,} = req.body;
   

    if (!email || !password) {
      return res.status(400).json({ error: 'Email y contraseña son requeridos' });
    }

    const { user, token } = await UserModel.create({ name, email, password, id_rol });

    res.status(201).json({ user, token });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email y contraseña son requeridos' });
    }

    const { token, user } = await UserModel.findByCredentials(email, password);

    

    res.json({ user, token });
  } catch (error) {
    
    res.status(401).json({ error: error.message });
  }
};

export const getProfile = async (req, res) => {
  try {
    const user = await UserModel.findById(req.user.id);
    res.json(user);
  } catch (error) {
    res.status(404).json({ error: error.message });
  }
};