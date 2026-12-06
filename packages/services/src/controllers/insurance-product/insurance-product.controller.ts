import type { Request, Response } from 'express';
import { InsuranceProductService } from './insurance-product.service.js';
import { TInsuranceProductFilter } from '@org/validations';

const insuranceProductService = new InsuranceProductService();

export async function createProduct(req: Request, res: Response): Promise<void> {
  const product = await insuranceProductService.createProduct(
    {
      organizationId: req.user!.organizationId,
      userId: req.user!.id,
    },
    req.body,
  );

  res.status(201).json({
    success: true,
    message: 'Insurance product created successfully',
    data: product,
  });
}

export async function listProducts(req: Request, res: Response): Promise<void> {
  const result = await insuranceProductService.listProducts(
    req.user!.organizationId,
    req.query as unknown as TInsuranceProductFilter & {
      page: number;
      limit: number;
      sortBy: string;
      sortDirection: 'asc' | 'desc';
    },
  );

  res.status(200).json({
    success: true,
    message: 'Insurance products fetched successfully',
    data: result.products,
    pagination: result.pagination,
  });
}

export async function getProduct(req: Request, res: Response): Promise<void> {
  const product = await insuranceProductService.getProductById(
    req.user!.organizationId,
    String(req.params.id),
  );

  res.status(200).json({
    success: true,
    message: 'Insurance product fetched successfully',
    data: product,
  });
}

export async function updateProduct(req: Request, res: Response): Promise<void> {
  const product = await insuranceProductService.updateProduct(
    req.user!.organizationId,
    String(req.params.id),
    req.body,
  );

  res.status(200).json({
    success: true,
    message: 'Insurance product updated successfully',
    data: product,
  });
}

export async function deleteProduct(req: Request, res: Response): Promise<void> {
  await insuranceProductService.deleteProduct(req.user!.organizationId, String(req.params.id));

  res.status(200).json({
    success: true,
    message: 'Insurance product deleted successfully',
  });
}
