import { Types } from 'mongoose';
import { WorkflowDefinitionModel, type WorkflowDefinitionDocument } from '@org/database';
import type {
  TCreateWorkflowDefinitionInput,
  TUpdateWorkflowDefinitionInput,
  TWorkflowDefinitionFilter,
} from '@org/validations';
import { ApiError, NotFoundError } from '../../common/api-error.js';
import { buildPagination, buildPaginationResponse } from '../../common/pagination.util.js';

export class WorkflowDefinitionService {
  async createWorkflowDefinition(
    organizationId: string,
    userId: string,
    input: TCreateWorkflowDefinitionInput,
  ): Promise<WorkflowDefinitionDocument> {
    const existingDraft = await WorkflowDefinitionModel.findOne({
      organizationId: new Types.ObjectId(organizationId),
      productId: new Types.ObjectId(input.productId),
      status: 'DRAFT',
    }).lean();

    if (existingDraft) {
      throw new ApiError(409, 'A draft workflow definition already exists for this product');
    }

    return WorkflowDefinitionModel.create({
      ...input,
      organizationId,
      createdBy: userId,
      version: 1,
      status: 'DRAFT',
    });
  }

  async listWorkflowDefinitions(organizationId: string, filters: TWorkflowDefinitionFilter) {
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

    const [workflowDefinitions, total] = await Promise.all([
      WorkflowDefinitionModel.find(query)
        .sort(pagination.sort)
        .skip(pagination.skip)
        .limit(pagination.limit)
        .lean(),
      WorkflowDefinitionModel.countDocuments(query),
    ]);

    return {
      workflowDefinitions,
      pagination: buildPaginationResponse(filters.page, filters.limit, total),
    };
  }

  async getWorkflowDefinition(
    organizationId: string,
    workflowDefinitionId: string,
  ): Promise<WorkflowDefinitionDocument> {
    const workflowDefinition = await WorkflowDefinitionModel.findOne({
      _id: new Types.ObjectId(workflowDefinitionId),
      organizationId: new Types.ObjectId(organizationId),
    }).lean();

    if (!workflowDefinition) {
      throw new NotFoundError('Workflow definition not found');
    }

    return workflowDefinition as WorkflowDefinitionDocument;
  }

  async updateDraftWorkflowDefinition(
    organizationId: string,
    workflowDefinitionId: string,
    input: TUpdateWorkflowDefinitionInput,
  ): Promise<WorkflowDefinitionDocument> {
    const workflowDefinition = await WorkflowDefinitionModel.findOneAndUpdate(
      {
        _id: new Types.ObjectId(workflowDefinitionId),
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

    if (!workflowDefinition) {
      throw new NotFoundError('Draft workflow definition not found');
    }

    return workflowDefinition as WorkflowDefinitionDocument;
  }

  async publishWorkflowDefinition(
    organizationId: string,
    userId: string,
    workflowDefinitionId: string,
  ): Promise<WorkflowDefinitionDocument> {
    const workflowDefinition = await WorkflowDefinitionModel.findOne({
      _id: new Types.ObjectId(workflowDefinitionId),
      organizationId: new Types.ObjectId(organizationId),
      status: 'DRAFT',
    });

    if (!workflowDefinition) {
      throw new NotFoundError('Draft workflow definition not found');
    }

    const latestPublishedWorkflow = await WorkflowDefinitionModel.findOne({
      organizationId: new Types.ObjectId(organizationId),
      productId: workflowDefinition.productId,
      status: 'PUBLISHED',
    })
      .sort({
        version: -1,
      })
      .lean();

    const nextVersion = (latestPublishedWorkflow?.version ?? 0) + 1;

    await WorkflowDefinitionModel.updateMany(
      {
        organizationId: new Types.ObjectId(organizationId),
        productId: workflowDefinition.productId,
        status: 'PUBLISHED',
      },
      {
        $set: {
          status: 'ARCHIVED',
          archivedAt: new Date(),
        },
      },
    );

    workflowDefinition.version = nextVersion;
    workflowDefinition.status = 'PUBLISHED';
    workflowDefinition.publishedAt = new Date();
    workflowDefinition.publishedBy = new Types.ObjectId(userId);

    await workflowDefinition.save();

    return workflowDefinition;
  }

  async archiveWorkflowDefinition(
    organizationId: string,
    workflowDefinitionId: string,
  ): Promise<void> {
    const result = await WorkflowDefinitionModel.updateOne(
      {
        _id: new Types.ObjectId(workflowDefinitionId),
        organizationId: new Types.ObjectId(organizationId),
        status: 'PUBLISHED',
      },
      {
        $set: {
          status: 'ARCHIVED',
          archivedAt: new Date(),
        },
      },
    );

    if (result.matchedCount === 0) {
      throw new NotFoundError('Published workflow definition not found');
    }
  }

  async getPublishedWorkflowDefinition(
    organizationId: string,
    productId: string,
  ): Promise<WorkflowDefinitionDocument> {
    const workflowDefinition = await WorkflowDefinitionModel.findOne({
      organizationId: new Types.ObjectId(organizationId),
      productId: new Types.ObjectId(productId),
      status: 'PUBLISHED',
    })
      .sort({
        version: -1,
      })
      .lean();

    if (!workflowDefinition) {
      throw new NotFoundError('No published workflow definition found for this product');
    }

    return workflowDefinition as WorkflowDefinitionDocument;
  }
}
