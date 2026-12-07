import type { Request, Response } from 'express';
import { OrganizationModel } from '@org/database';

export async function listOrganizations(_req: Request, res: Response): Promise<void> {
  const organizations = await OrganizationModel.find({}).sort({ createdAt: -1 }).lean();

  res.status(200).json({
    success: true,
    message: 'Organizations fetched successfully',
    data: {
      items: organizations,
      total: organizations.length,
    },
  });
}

export async function createOrganization(req: Request, res: Response): Promise<void> {
  const organization = await OrganizationModel.create({
    name: req.body.name,
    slug: req.body.slug,
    // email: req.body.email,
    // isActive: true,
  });

  res.status(201).json({
    success: true,
    message: 'Organization created successfully',
    data: organization,
  });
}
