import { Types } from 'mongoose';
import { InsuranceProductModel, type InsuranceProductDocument } from '@org/database';
import type {
  TCreateInsuranceProductInput,
  TInsuranceProductFilter,
  TUpdateInsuranceProductInput,
} from '@org/validations';
import { buildPagination, buildPaginationResponse, NotFoundError } from '../../index.js';

export type TCreateProductContext = {
  organizationId: string;
  userId: string;
};

export class InsuranceProductService {
  async createProduct(
    context: TCreateProductContext,
    input: TCreateInsuranceProductInput,
  ): Promise<InsuranceProductDocument> {
    return InsuranceProductModel.create({
      ...input,
      organizationId: context.organizationId,
    });
  }

  async listProducts(
    organizationId: string,
    filters: TInsuranceProductFilter & {
      page: number;
      limit: number;
      sortBy: string;
      sortDirection: 'asc' | 'desc';
    },
  ) {
    const query: Record<string, unknown> = {
      organizationId: new Types.ObjectId(organizationId),
    };

    if (filters.type) {
      query.type = filters.type;
    }

    if (filters.isActive !== undefined) {
      query.isActive = filters.isActive === 'true';
    }

    if (filters.search) {
      const escapedSearch = filters.search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

      query.name = {
        $regex: escapedSearch,
        $options: 'i',
      };
    }

    const pagination = buildPagination({
      page: filters.page,
      limit: filters.limit,
      sortBy: filters.sortBy,
      sortDirection: filters.sortDirection,
    });

    const [products, total] = await Promise.all([
      InsuranceProductModel.find(query)
        .sort(pagination.sort)
        .skip(pagination.skip)
        .limit(pagination.limit)
        .lean(),
      InsuranceProductModel.countDocuments(query),
    ]);

    return {
      products,
      pagination: buildPaginationResponse(filters.page, filters.limit, total),
    };
  }

  async getProductById(
    organizationId: string,
    productId: string,
  ): Promise<InsuranceProductDocument> {
    const product = await InsuranceProductModel.findOne({
      _id: new Types.ObjectId(productId),
      organizationId: new Types.ObjectId(organizationId),
    }).lean();

    if (!product) {
      throw new NotFoundError('Insurance product not found');
    }

    return product as InsuranceProductDocument;
  }

  async updateProduct(
    organizationId: string,
    productId: string,
    input: TUpdateInsuranceProductInput,
  ): Promise<InsuranceProductDocument> {
    const product = await InsuranceProductModel.findOneAndUpdate(
      {
        _id: new Types.ObjectId(productId),
        organizationId: new Types.ObjectId(organizationId),
      },
      {
        $set: input,
      },
      {
        new: true,
        runValidators: true,
      },
    ).lean();

    if (!product) {
      throw new NotFoundError('Insurance product not found');
    }

    return product as InsuranceProductDocument;
  }

  async deleteProduct(organizationId: string, productId: string): Promise<void> {
    const result = await InsuranceProductModel.findOneAndDelete({
      _id: new Types.ObjectId(productId),
      organizationId: new Types.ObjectId(organizationId),
    });

    if (!result) {
      throw new NotFoundError('Insurance product not found');
    }
  }
}
