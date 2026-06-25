import { Router } from 'express';
import authController from "../controllers/auth.controller";

const router = Router();

router.post('/register', authController.register);
router.post('/account-activation', authController.accountActivation);
router.post('/account-activation-link-create', authController.accountActivationLinkCreate);
router.post('/login', authController.login);
router.post('/logingoogle', authController.logingoogle);
router.post('/forgot-password-email', authController.forgotPasswordEmail); // step 1
router.post('/forgot-password-otp', authController.forgotPasswordOtp); // step 2
router.post('/forgot-password-new-password', authController.forgotPasswordNewPassword); // step 3

export default router;
