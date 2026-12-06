import { Schema, model, Document } from 'mongoose';
import type { TUser, TUserRole, TUserStatus } from '@org/validations';

export interface UserDocument extends Document, Omit<TUser, '_id'> {}

const UserSchema = new Schema<UserDocument>(
  {
    organizationId: {
      type: Schema.Types.ObjectId,
      ref: 'Organization',
      required: [true, 'organizationId is required'],
      index: true,
    },
    name: {
      type: String,
      required: [true, 'name is required'],
      trim: true,
      maxlength: 100,
    },
    email: {
      type: String,
      required: [true, 'email is required'],
      lowercase: true,
      trim: true,
    },
    passwordHash: {
      type: String,
      required: [true, 'passwordHash is required'],
      select: false,
    },
    role: {
      type: String,
      enum: [
        'SUPER_ADMIN',
        'ORGANIZATION_ADMIN',
        'CLAIMS_OFFICER',
        'REVIEWER',
        'CUSTOMER',
      ] as TUserRole[],
      required: [true, 'role is required'],
      index: true,
    },
    status: {
      type: String,
      enum: ['ACTIVE', 'INACTIVE'] as TUserStatus[],
      default: 'ACTIVE',
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

UserSchema.index({ organizationId: 1, email: 1 }, { unique: true });

export const UserModel = model<UserDocument>('User', UserSchema);
