import { Types } from 'mongoose';
import { FormDefinitionModel, type FormDefinitionDocument } from '@org/database';
import { ApiError, NotFoundError } from '../../common/api-error.js';
import { buildPagination, buildPaginationResponse } from '../../common/pagination.util.js';
import type {
  TCreateFormDefinitionInput,
  TFormDefinitionFilter,
  TUpdateFormDefinitionInput,
} from '@org/validations';

export class FormDefinitionService {
  async createFormDefinition(
    organizationId: string,
    userId: string,
    input: TCreateFormDefinitionInput,
  ): Promise<FormDefinitionDocument> {
    const existingDraft = await FormDefinitionModel.findOne({
      organizationId: new Types.ObjectId(organizationId),
      productId: new Types.ObjectId(input.productId),
      status: 'DRAFT',
    }).lean();

    if (existingDraft) {
      throw new ApiError(409, 'A draft form definition already exists for this product');
    }

    return FormDefinitionModel.create({
      ...input,
      organizationId,
      createdBy: userId,
      version: 1,
      status: 'DRAFT',
    });
  }

  async listFormDefinitions(organizationId: string, filters: TFormDefinitionFilter) {
    const query: Record<string, unknown> = {
      organizationId: new Types.ObjectId(organizationId),
    };

    if (filters.productId) {
      query.productId = new Types.ObjectId(filters.productId);
    }

    if (filters.status) {
      query.status = filters.status;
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

    const [formDefinitions, total] = await Promise.all([
      FormDefinitionModel.find(query)
        .sort(pagination.sort)
        .skip(pagination.skip)
        .limit(pagination.limit)
        .lean(),
      FormDefinitionModel.countDocuments(query),
    ]);

    return {
      formDefinitions,
      pagination: buildPaginationResponse(filters.page, filters.limit, total),
    };
  }

  async getFormDefinition(
    organizationId: string,
    formDefinitionId: string,
  ): Promise<FormDefinitionDocument> {
    const formDefinition = await FormDefinitionModel.findOne({
      _id: new Types.ObjectId(formDefinitionId),
      organizationId: new Types.ObjectId(organizationId),
    }).lean();

    if (!formDefinition) {
      throw new NotFoundError('Form definition not found');
    }

    return formDefinition as FormDefinitionDocument;
  }

  async updateDraftFormDefinition(
    organizationId: string,
    formDefinitionId: string,
    input: TUpdateFormDefinitionInput,
  ): Promise<FormDefinitionDocument> {
    const formDefinition = await FormDefinitionModel.findOneAndUpdate(
      {
        _id: new Types.ObjectId(formDefinitionId),
        organizationId: new Types.ObjectId(organizationId),
        status: 'DRAFT',
      },
      {
        $set: input,
      },
      {
        new: true,
        runValidators: true,
      },
    ).lean();

    if (!formDefinition) {
      throw new NotFoundError('Draft form definition not found');
    }

    return formDefinition as FormDefinitionDocument;
  }

  async publishFormDefinition(
    organizationId: string,
    userId: string,
    formDefinitionId: string,
  ): Promise<FormDefinitionDocument> {
    const formDefinition = await FormDefinitionModel.findOne({
      _id: new Types.ObjectId(formDefinitionId),
      organizationId: new Types.ObjectId(organizationId),
      status: 'DRAFT',
    });

    if (!formDefinition) {
      throw new NotFoundError('Draft form definition not found');
    }

    const latestPublishedForm = await FormDefinitionModel.findOne({
      organizationId: new Types.ObjectId(organizationId),
      productId: formDefinition.productId,
      status: 'PUBLISHED',
    })
      .sort({
        version: -1,
      })
      .lean();

    const nextVersion = (latestPublishedForm?.version ?? 0) + 1;

    await FormDefinitionModel.updateMany(
      {
        organizationId: new Types.ObjectId(organizationId),
        productId: formDefinition.productId,
        status: 'PUBLISHED',
      },
      {
        $set: {
          status: 'ARCHIVED',
        },
      },
    );

    formDefinition.version = nextVersion;
    formDefinition.status = 'PUBLISHED';
    formDefinition.publishedAt = new Date();
    formDefinition.publishedBy = new Types.ObjectId(userId);

    await formDefinition.save();

    return formDefinition;
  }

  async archiveFormDefinition(organizationId: string, formDefinitionId: string): Promise<void> {
    const result = await FormDefinitionModel.updateOne(
      {
        _id: new Types.ObjectId(formDefinitionId),
        organizationId: new Types.ObjectId(organizationId),
        status: 'PUBLISHED',
      },
      {
        $set: {
          status: 'ARCHIVED',
        },
      },
    );

    if (result.matchedCount === 0) {
      throw new NotFoundError('Published form definition not found');
    }
  }

  async getPublishedFormDefinition(
    organizationId: string,
    productId: string,
  ): Promise<FormDefinitionDocument> {
    const formDefinition = await FormDefinitionModel.findOne({
      organizationId: new Types.ObjectId(organizationId),
      productId: new Types.ObjectId(productId),
      status: 'PUBLISHED',
    })
      .sort({
        version: -1,
      })
      .lean();

    if (!formDefinition) {
      throw new NotFoundError('No published form definition found for this product');
    }

    return formDefinition as FormDefinitionDocument;
  }
}
