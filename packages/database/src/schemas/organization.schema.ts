import { Schema, model, Document } from 'mongoose';
import type { TOrganization, TOrganizationStatus } from '@org/validations';

export interface OrganizationDocument extends Document, Omit<TOrganization, '_id'> {}

const OrganizationSchema = new Schema<OrganizationDocument>(
  {
    name: { type: String, required: [true, 'name is required'], trim: true, maxlength: 100 },
    slug: {
      type: String,
      required: [true, 'slug is required'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    status: {
      type: String,
      enum: ['ACTIVE', 'INACTIVE'] as TOrganizationStatus[],
      default: 'ACTIVE',
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

OrganizationSchema.index({ slug: 1 }, { unique: true });

export const OrganizationModel = model<OrganizationDocument>('Organization', OrganizationSchema);
