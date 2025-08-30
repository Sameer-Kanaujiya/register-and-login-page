import express from 'express';
import multer from 'multer';
import { registerUser, loginUser } from '../controllers/authController.js';


const router = express.Router();


// Multer Setup (for image uploads)
const upload = multer({ dest: 'uploads/' });


router.post('/register', upload.single('avatar'), registerUser);
router.post('/login', loginUser);

export const logoutUser = (req, res) => {
  res.clearCookie('jwt');
  res.json({ message: 'Logged out successfully' });
};

router.post('/logout', logoutUser);



export default router;