import { Request, Response } from 'express';
import User from '../modules/user.model';
import { asyncHandler } from '../utils/asyncHandler';
import { ApiError } from '../utils/apiError';
import { ApiResponse } from '../utils/apiResponse';
import {
  registerSchema,
  emailOnlySchema,
  loginSchema,
  otpOnlySchema,
  forgotPasswordSchema,
  normalizeEmail,
  googleLoginSchema,
} from '../validations/user.validation';
import { generateToken } from '../utils/jwt';
import {
  sendMail,
  getAccountActivationHtml,
  getForgotPasswordOtpHtml,
} from '../services/mail.service';
import {
  comparePassword,
  generateRandomToken,
  hashPassword,
  randomPasswordHashed,
} from '../utils/password.util';
import { generateSlugId } from '../utils/generateSlugId';

// @desc register
// @route POST /api/auth/register
// @access Public
export const register = asyncHandler(async (req: Request, res: Response) => {
  // ================= VALIDATION =================
  const parsed = registerSchema.safeParse(req.body);

  if (!parsed.success) {
    throw new ApiError(
      400,
      parsed.error.issues.map((e) => e.message).join(', '),
    );
  }

  let { name, email, password } = parsed.data;

  // normalize email (IMPORTANT)
  email = normalizeEmail(email);

  // safer username generation
  const username = generateSlugId('nb', name);

  const activationToken = generateRandomToken(20);

  // ================= CHECK USER =================
  const existingUser = await User.findOne({ email });

  if (existingUser) {
    if (existingUser.active) {
      throw new ApiError(400, 'Email already registered. Please login.');
    }

    // resend activation
    const newToken = generateRandomToken(20);

    existingUser.activationToken = newToken;
    await existingUser.save();

    const html = await getAccountActivationHtml({
      name: existingUser.name,
      email: existingUser.email,
      activationLink: `${process.env.URL}/account-verification/${newToken}`,
      companyname: process.env.COMPANY_NAME!,
      companylogo: `${process.env.API_URL}/uploads/assets/static/nbcomart-logo.png`,
    });

    sendMail(
      existingUser.email,
      `${process.env.COMPANY_NAME} : Account Activation`,
      html,
    ).catch((err) => console.error('EMAIL ERROR:', err));

    return res
      .status(200)
      .json(new ApiResponse(200, 'Activation email resent'));
  }

  // ================= CREATE USER =================
  const hashedPassword = await hashPassword(password);

  const user = await User.create({
    name,
    username,
    email,
    password: hashedPassword,
    activationToken,
    active: false,
    terms: req.body.terms,
  });

  // ================= SEND EMAIL =================
  const html = await getAccountActivationHtml({
    name,
    email,
    activationLink: `${process.env.URL}/account-verification/${activationToken}`,
    companyname: process.env.COMPANY_NAME!,
    companylogo: `${process.env.API_URL}/uploads/assets/static/nbcomart-logo.png`,
  });

  sendMail(
    email,
    `${process.env.COMPANY_NAME} : Account Activation`,
    html,
  ).catch((err) => console.error('EMAIL ERROR:', err));

  // ================= RESPONSE =================
  return res.status(201).json(
    new ApiResponse(201, 'Registration successful. Check your email.', {
      _id: user._id,
      name: user.name,
      email: user.email,
      token: generateToken(user._id.toString()),
    }),
  );
});

// @desc account activation
// @route POST /api/auth/account-activation
// @access Public
export const accountActivation = asyncHandler(
  async (req: Request, res: Response) => {
    const { token } = req.body;

    // ================= VALIDATION =================
    if (!token || typeof token !== 'string') {
      throw new ApiError(400, 'Activation token is required');
    }

    if (token.length > 100) {
      throw new ApiError(400, 'Invalid activation token');
    }

    // ================= FIND USER =================
    const user = await User.findOne({ activationToken: token });

    if (!user) {
      throw new ApiError(400, 'Invalid or expired activation link');
    }

    // ================= ACTIVATE USER =================
    user.activationToken = null;
    user.active = true;

    await user.save();

    // ================= RESPONSE =================
    return res
      .status(200)
      .json(new ApiResponse(200, 'Account successfully activated'));
  },
);

// @desc account activation link create
// @route POST /api/auth/account-activation-link-create
// @access Private
export const accountActivationLinkCreate = asyncHandler(
  async (req: Request, res: Response) => {
    const parsed = emailOnlySchema.safeParse(req.body);

    if (!parsed.success) {
      throw new ApiError(
        400,
        parsed.error.issues.map((e) => e.message).join(', '),
      );
    }
    let { email } = parsed.data;
    // ================= FIND USER =================
    email = normalizeEmail(parsed.data.email);
    const user = await User.findOne({ email });

    if (!user) {
      throw new ApiError(
        400,
        'No account found with this email. Please register first.',
      );
    }

    // ================= GENERATE TOKEN =================
    const activationToken = generateRandomToken(20);

    const activationLink = `${process.env.URL}/account-verification/${activationToken}`;

    // ================= RENDER TEMPLATE =================
    const html = await getAccountActivationHtml({
      activationLink,
      name: user.name,
      email: user.email,
      companyname: process.env.COMPANY_NAME!,
      companylogo: `${process.env.API_URL}/uploads/assets/static/nbcomart-logo.png`,
    });

    // ================= SEND EMAIL (NON-BLOCKING STYLE) =================
    sendMail(
      user.email,
      `${process.env.COMPANY_NAME} : Account Activation`,
      html,
    ).catch((err) => console.error('EMAIL ERROR:', err));

    // ================= UPDATE USER =================
    user.activationToken = activationToken;
    user.active = false;
    await user.save();

    // ================= RESPONSE =================
    return res
      .status(200)
      .json(
        new ApiResponse(200, 'Activation link sent successfully to your email'),
      );
  },
);

// @desc login
// @route POST /api/auth/login
// @access Public
export const login = asyncHandler(async (req: Request, res: Response) => {
  // ================= VALIDATION =================
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    throw new ApiError(
      400,
      parsed.error.issues.map((e) => e.message).join(', '),
    );
  }

  let { email, password } = parsed.data;

  // ================= FIND USER =================
  const user = await User.findOne({ email });

  if (!user) {
    throw new ApiError(400, 'Invalid email or password');
  }

  // ================= CHECK ACCOUNT STATUS =================
  if (!user.active) {
    throw new ApiError(400, 'Please activate your account via email link');
  }

  // ================= PASSWORD CHECK =================
  const isMatch = await comparePassword(password, user.password);

  if (!isMatch) {
    throw new ApiError(400, 'Invalid email or password');
  }
  user.isOnline = true;
  user.lastSeen = new Date();
  await user.save();
  // ================= RESPONSE =================
  return res.status(200).json(
    new ApiResponse(200, 'Login successful', {
      _id: user._id,
      name: user.name,
      username: user.username,
      email: user.email,
      avatar: user.avatar,
      active: user.active,
      role: user.role,
      token: generateToken(user._id.toString()),
    }),
  );
});
// @desc Google login/register
// @route POST /api/auth/google
// @access Public
export const logingoogle = asyncHandler(async (req: Request, res: Response) => {
  // ================= ZOD VALIDATION =================
  const parsed = googleLoginSchema.safeParse(req.body);
  if (!parsed.success) {
    throw new ApiError(
      400,
      parsed.error.issues.map((e) => e.message).join(', '),
    );
  }
  const { name, googleId, googleAvatar } = parsed.data;
  const email = normalizeEmail(parsed.data.email);

  // ================= CHECK GOOGLE USER =================
  let user = await User.findOne({ email, googleId });
  if (user && user.active) {
    // ================= RESPONSE =================
    user.isOnline = true;
    user.lastSeen = new Date();
    await user.save();

    return res.status(200).json(
      new ApiResponse(200, 'Login successful', {
        _id: user._id,
        name: user.name,
        username: user.username,
        email: user.email,
        avatar: user.avatar,
        googleId: user.googleId,
        active: user.active,
        role: user.role,
        token: generateToken(user._id.toString()),
      }),
    );
  }
  // ================= CHECK EXISTING EMAIL USER =================
  const existingEmailUser = await User.findOne({ email });

  if (existingEmailUser && !existingEmailUser.googleId) {
    throw new ApiError(
      400,
      'Email already registered with password. Please login normally.',
    );
  }

  // ================= GENERATE USERNAME =================
  const username = generateSlugId('nb', name);

  // ================= FIX: PASSWORD REQUIRED IN SCHEMA =================
  const randomPassword = await randomPasswordHashed(20); // generate random password since it's required but won't be used for Google accounts
  // ================= CREATE USER =================
  user = await User.create({
    name,
    username,
    email,
    googleId,
    avatar: googleAvatar || '',
    password: randomPassword,
    active: true,
    isOnline: true,
    lastSeen: new Date(),
  });
  // ================= RESPONSE =================

  return res.status(201).json(
    new ApiResponse(201, 'Google login successful', {
      _id: user._id,
      name: user.name,
      username: user.username,
      email: user.email,
      googleId: user.googleId,
      avatar: user.avatar,
      role: user.role,
      token: generateToken(user._id.toString()),
    }),
  );
});

// @desc forgot password email
// @route POST /api/auth/forgot-password-email
// @access Public
export const forgotPasswordEmail = asyncHandler(
  async (req: Request, res: Response) => {
    // ================= VALIDATION =================
    const parsed = emailOnlySchema.safeParse(req.body);

    if (!parsed.success) {
      throw new ApiError(
        400,
        parsed.error.issues.map((e) => e.message).join(', '),
      );
    }
    let { email } = parsed.data;

    // normalize email (IMPORTANT)
    email = normalizeEmail(parsed.data.email);
    // ================= FIND USER =================
    const user = await User.findOne({ email });

    // SECURITY NOTE:
    // Don't reveal whether email exists (prevents user enumeration)
    if (!user) {
      throw new ApiError(400, 'If the email exists, OTP will be sent shortly');
    }

    // ================= GENERATE OTP =================
    const otp = Math.floor(100000 + Math.random() * 900000);

    // (optional better security: expiry)
    user.otp = otp as any;
    user.otpExpiry = new Date(Date.now() + 10 * 60 * 1000); // 10 min

    await user.save();

    // ================= TEMPLATE =================
    const html = await getForgotPasswordOtpHtml({
      otp,
      name: user.name,
      email: user.email,
      companyname: process.env.COMPANY_NAME!,
      companylogo: `${process.env.API_URL}/uploads/assets/static/nbcomart-logo.png`,
    });

    // ================= SEND EMAIL (NON-BLOCKING) =================
    sendMail(
      user.email,
      `${process.env.COMPANY_NAME} : Forgot Password OTP`,
      html,
    ).catch((err) => console.error('EMAIL ERROR:', err));

    // ================= RESPONSE =================
    return res.status(200).json(
      new ApiResponse(200, 'If the email exists, OTP has been sent', {
        email: user.email,
      }),
    );
  },
);

// @desc forgot password otp verification
// @route POST /api/auth/forgot-password-otp
// @access Public
export const forgotPasswordOtp = asyncHandler(
  async (req: Request, res: Response) => {
    // ================= VALIDATION =================
    const parsed = emailOnlySchema.safeParse(req.body);
    const parsedOtp = otpOnlySchema.safeParse(req.body);
    if (!parsed.success) {
      throw new ApiError(
        400,
        parsed.error.issues.map((e) => e.message).join(', '),
      );
    }
    if (!parsedOtp.success) {
      throw new ApiError(
        400,
        parsedOtp.error.issues.map((e) => e.message).join(', '),
      );
    }
    let { email } = parsed.data;
    const { otp } = parsedOtp.data;
    // normalize email (IMPORTANT)
    email = normalizeEmail(parsed.data.email);
    // ================= FIND USER =================
    const user = await User.findOne({ email });

    if (!user || !user.otp) {
      throw new ApiError(400, 'Invalid OTP or email');
    }

    // ================= CHECK OTP EXPIRY =================
    if (user.otpExpiry && new Date() > new Date(user.otpExpiry)) {
      throw new ApiError(400, 'OTP has expired. Please request again.');
    }

    // ================= VERIFY OTP =================
    if (user.otp.toString() !== otp) {
      throw new ApiError(400, 'Incorrect OTP');
    }

    // ================= RESPONSE =================
    return res.status(200).json(
      new ApiResponse(
        200,
        'OTP verified successfully. Please reset your password.',
        {
          email: user.email,
          otp: otp,
        },
      ),
    );
  },
);

// @desc forgot password new password
// @route POST /api/auth/forgot-password-new-password
// @access Public
export const forgotPasswordNewPassword = asyncHandler(
  async (req: Request, res: Response) => {
    // ================= VALIDATION =================
    const parsed = forgotPasswordSchema.safeParse(req.body);

    if (!parsed.success) {
      throw new ApiError(
        400,
        parsed.error.issues.map((e) => e.message).join(', '),
      );
    }

    let { email, otp, password } = parsed.data;
    // normalize email (IMPORTANT)
    email = normalizeEmail(email);
    // ================= FIND USER =================
    const user = await User.findOne({ email });

    if (!user || !user.otp) {
      throw new ApiError(400, 'Invalid email or OTP');
    }

    // ================= OTP EXPIRY CHECK =================
    if (user.otpExpiry && new Date() > new Date(user.otpExpiry)) {
      throw new ApiError(400, 'OTP expired. Please request again.');
    }

    // ================= VERIFY OTP =================
    if (user.otp.toString() !== otp) {
      throw new ApiError(400, 'Incorrect OTP');
    }

    // ================= UPDATE PASSWORD =================
    const hashedPassword = await hashPassword(password);

    user.password = hashedPassword;
    user.otp = null;
    user.otpExpiry = null;

    await user.save();

    // ================= RESPONSE =================
    return res.status(200).json(
      new ApiResponse(200, 'Password successfully changed', {
        email: user.email,
      }),
    );
  },
);


export default {
  register,
  accountActivation,
  accountActivationLinkCreate,
  login,
  logingoogle,
  forgotPasswordEmail,
  forgotPasswordOtp,
  forgotPasswordNewPassword,
};
