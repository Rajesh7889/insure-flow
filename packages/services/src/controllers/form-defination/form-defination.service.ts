import { Types } from 'mongoose';
import { FormDefinitionModel, type TFormDefinitionDocument } from '@org/database';
import type {
  TCreateFormDefinitionInput,
  TFormDefinitionFilter,
  TUpdateFormDefinitionInput,
} from '@org/validations';
import { ApiError, NotFoundError } from '../../common/api-error.js';
import { buildPagination, buildPaginationResponse } from '../../common/pagination.util.js';

export class FormDefinitionService {
  async createForm(
    organizationId: string,
    userId: string,
    input: TCreateFormDefinitionInput,
  ): Promise<TFormDefinitionDocument> {
    const existingDraft = await FormDefinitionModel.findOne({
      organizationId: new Types.ObjectId(organizationId),
      insuranceProductId: new Types.ObjectId(input.insuranceProductId),
      status: 'DRAFT',
    }).lean();

    if (existingDraft) {
      throw new ApiError(409, 'A draft form already exists for this insurance product');
    }

    const form = await FormDefinitionModel.create({
      ...input,
      organizationId,
      createdBy: userId,
      version: 1,
      status: 'DRAFT',
    });

    return form;
  }

  async listForms(
    organizationId: string,
    filters: TFormDefinitionFilter,
  ): Promise<{
    forms: TFormDefinitionDocument[];
    pagination: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    };
  }> {
    const query: Record<string, unknown> = {
      organizationId: new Types.ObjectId(organizationId),
    };

    if (filters.insuranceProductId) {
      query.insuranceProductId = new Types.ObjectId(filters.insuranceProductId);
    }

    if (filters.status) {
      query.status = filters.status;
    }

    const pagination = buildPagination({
      page: filters.page,
      limit: filters.limit,
      sortBy: filters.sortBy,
      sortDirection: filters.sortDirection,
    });

    const [forms, total] = await Promise.all([
      FormDefinitionModel.find(query)
        .sort(pagination.sort)
        .skip(pagination.skip)
        .limit(pagination.limit)
        .lean(),
      FormDefinitionModel.countDocuments(query),
    ]);

    return {
      forms: forms as TFormDefinitionDocument[],
      pagination: buildPaginationResponse(filters.page, filters.limit, total),
    };
  }

  async getForm(organizationId: string, formId: string): Promise<TFormDefinitionDocument> {
    const form = await FormDefinitionModel.findOne({
      _id: new Types.ObjectId(formId),
      organizationId: new Types.ObjectId(organizationId),
    }).lean();

    if (!form) {
      throw new NotFoundError('Form definition not found');
    }

    return form as TFormDefinitionDocument;
  }

  async updateDraftForm(
    organizationId: string,
    formId: string,
    input: TUpdateFormDefinitionInput,
  ): Promise<TFormDefinitionDocument> {
    const form = await FormDefinitionModel.findOneAndUpdate(
      {
        _id: new Types.ObjectId(formId),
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

    if (!form) {
      throw new NotFoundError('Draft form definition not found');
    }

    return form as TFormDefinitionDocument;
  }

  async publishForm(
    organizationId: string,
    userId: string,
    formId: string,
  ): Promise<TFormDefinitionDocument> {
    const form = await FormDefinitionModel.findOne({
      _id: new Types.ObjectId(formId),
      organizationId: new Types.ObjectId(organizationId),
      status: 'DRAFT',
    });

    if (!form) {
      throw new NotFoundError('Draft form definition not found');
    }

    const latestPublished = await FormDefinitionModel.findOne({
      organizationId: new Types.ObjectId(organizationId),
      insuranceProductId: form.insuranceProductId,
      status: 'PUBLISHED',
    })
      .sort({
        version: -1,
      })
      .lean();

    const nextVersion = (latestPublished?.version ?? 0) + 1;

    await FormDefinitionModel.updateMany(
      {
        organizationId: new Types.ObjectId(organizationId),
        insuranceProductId: form.insuranceProductId,
        status: 'PUBLISHED',
      },
      {
        $set: {
          status: 'ARCHIVED',
        },
      },
    );

    form.version = nextVersion;
    form.status = 'PUBLISHED';
    form.publishedAt = new Date();
    form.publishedBy = new Types.ObjectId(userId);

    await form.save();

    return form;
  }

  async archiveForm(organizationId: string, formId: string): Promise<void> {
    const result = await FormDefinitionModel.updateOne(
      {
        _id: new Types.ObjectId(formId),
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

  async getPublishedFormByProduct(
    organizationId: string,
    insuranceProductId: string,
  ): Promise<TFormDefinitionDocument> {
    const form = await FormDefinitionModel.findOne({
      organizationId: new Types.ObjectId(organizationId),
      insuranceProductId: new Types.ObjectId(insuranceProductId),
      status: 'PUBLISHED',
    })
      .sort({
        version: -1,
      })
      .lean();

    if (!form) {
      throw new NotFoundError('No published form definition found for this insurance product');
    }

    return form as TFormDefinitionDocument;
  }
}
