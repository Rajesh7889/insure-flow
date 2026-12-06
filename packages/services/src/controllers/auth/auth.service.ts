import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { OrganizationModel, UserModel } from '@org/database';
import type { TLoginInput, TRegisterInput } from '@org/validations';
import { ConflictError, UnauthorizedError } from '../../common/api-error.js';

export type TAuthResult = {
  user: {
    id: string;
    organizationId: string;
    name: string;
    email: string;
    role: string;
  };
  accessToken: string;
};

export class AuthService {
  async register(input: TRegisterInput): Promise<TAuthResult> {
    const existingUser = await UserModel.findOne({
      email: input.email,
    }).lean();

    if (existingUser) {
      throw new ConflictError('A user with this email already exists');
    }

    const organization = await OrganizationModel.create({
      name: input.organizationName,
      slug: input.organizationName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, ''),
      status: 'ACTIVE',
    });

    const passwordHash = await bcrypt.hash(input.password, 10);

    const user = await UserModel.create({
      organizationId: organization._id,
      name: input.name,
      email: input.email,
      passwordHash,
      role: 'ORGANIZATION_ADMIN',
      status: 'ACTIVE',
    });

    return this.createAuthResult(user);
  }

  async login(input: TLoginInput): Promise<TAuthResult> {
    const user = await UserModel.findOne({
      email: input.email,
    }).select('+passwordHash');

    if (!user) {
      throw new UnauthorizedError('Invalid email or password');
    }

    const isPasswordValid = await bcrypt.compare(input.password, user.passwordHash);

    if (!isPasswordValid) {
      throw new UnauthorizedError('Invalid email or password');
    }

    if (user.status !== 'ACTIVE') {
      throw new UnauthorizedError('User account is inactive');
    }

    return this.createAuthResult(user);
  }

  async getProfile(userId: string) {
    const user = await UserModel.findById(userId).select('-passwordHash').lean();

    if (!user) {
      throw new UnauthorizedError('User not found');
    }

    return user;
  }

  private createAuthResult(user: {
    _id: { toString(): string };
    organizationId: { toString(): string };
    name: string;
    email: string;
    role: string;
  }): TAuthResult {
    const secret = process.env.JWT_SECRET;

    if (!secret) {
      throw new Error('JWT_SECRET is not configured');
    }

    const expiresIn = (process.env.JWT_EXPIRES_IN ?? '1d') as jwt.SignOptions['expiresIn'];

    const accessToken = jwt.sign(
      {
        sub: user._id.toString(),
        organizationId: user.organizationId.toString(),
        email: user.email,
        role: user.role,
      },
      secret,
      {
        expiresIn,
      },
    );

    return {
      user: {
        id: user._id.toString(),
        organizationId: user.organizationId.toString(),
        name: user.name,
        email: user.email,
        role: user.role,
      },
      accessToken,
    };
  }
}
