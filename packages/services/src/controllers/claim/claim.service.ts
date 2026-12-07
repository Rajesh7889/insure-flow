import { Types } from 'mongoose';
import {
  ClaimModel,
  FormDefinitionModel,
  InsuranceProductModel,
  WorkflowDefinitionModel,
  type ClaimDocument,
} from '@org/database';
import type {
  TClaimActionInput,
  TClaimFilter,
  TCreateClaimInput,
  TSubmitClaimInput,
  TWorkflowDefinition,
} from '@org/validations';
import { ApiError, NotFoundError } from '../../common/api-error.js';
import { buildPagination, buildPaginationResponse } from '../../common/pagination.util.js';
import { WorkflowExecutionService } from '../workflow-execution/workflow-execution.service.js';
import { ClaimFormValidationService } from '../claim-form-validation/claim-form-validation.service.js';
import { AuditService } from '../audit/audit.service.js';
import { NotificationService } from '../notification/notification.service.js';

const auditService = new AuditService();
const notificationService = new NotificationService();
const workflowExecutionService = new WorkflowExecutionService();
const claimFormValidationService = new ClaimFormValidationService();
export class ClaimService {
  async createClaim(
    organizationId: string,
    customerId: string,
    input: TCreateClaimInput,
  ): Promise<ClaimDocument> {
    const product = await InsuranceProductModel.findOne({
      _id: new Types.ObjectId(input.productId),
      organizationId: new Types.ObjectId(organizationId),
    }).lean();

    if (!product) {
      throw new NotFoundError('Insurance product not found');
    }

    const formDefinition = await FormDefinitionModel.findOne({
      _id: new Types.ObjectId(input.formVersionId),
      organizationId: new Types.ObjectId(organizationId),
      productId: new Types.ObjectId(input.productId),
      status: 'PUBLISHED',
    }).lean();

    if (!formDefinition) {
      throw new NotFoundError('Published form definition not found for this product');
    }

    return ClaimModel.create({
      organizationId,
      customerId,
      productId: input.productId,
      formVersionId: input.formVersionId,
      formSnapshot: {
        formDefinitionId: formDefinition._id.toString(),
        version: formDefinition.version,
        name: formDefinition.name,
        definition: formDefinition.definition,
      },
      formData: input.formData,
      amount: 0,
      status: 'DRAFT',
      history: [
        {
          action: 'CREATED',
          actorId: new Types.ObjectId(customerId),
          comment: 'Claim draft created',
          metadata: {
            formVersion: formDefinition.version,
          },
          occurredAt: new Date(),
        },
      ],
    });
  }

  async listClaims(
    organizationId: string,
    userId: string,
    userRole: string,
    filters: TClaimFilter,
  ) {
    const query: Record<string, unknown> = {
      organizationId: new Types.ObjectId(organizationId),
    };

    if (userRole === 'CUSTOMER') {
      query.customerId = new Types.ObjectId(userId);
    }

    if (filters.status) {
      query.status = filters.status;
    }

    if (filters.productId) {
      query.productId = new Types.ObjectId(filters.productId);
    }

    if (filters.search) {
      const escapedSearch = filters.search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

      query.formData = {
        $regex: escapedSearch,
        $options: 'i',
      };
    }

    if (filters.fromDate || filters.toDate) {
      query.createdAt = {};

      if (filters.fromDate) {
        query.createdAt = {
          ...(query.createdAt as Record<string, unknown>),
          $gte: filters.fromDate,
        };
      }

      if (filters.toDate) {
        query.createdAt = {
          ...(query.createdAt as Record<string, unknown>),
          $lte: filters.toDate,
        };
      }
    }

    const pagination = buildPagination({
      page: filters.page,
      limit: filters.limit,
      sortBy: filters.sortBy,
      sortDirection: filters.sortDirection,
    });

    const [claims, total] = await Promise.all([
      ClaimModel.find(query)
        .sort(pagination.sort)
        .skip(pagination.skip)
        .limit(pagination.limit)
        .lean(),
      ClaimModel.countDocuments(query),
    ]);

    return {
      claims: claims as ClaimDocument[],
      pagination: buildPaginationResponse(filters.page, filters.limit, total),
    };
  }

  async getClaim(
    organizationId: string,
    claimId: string,
    userId: string,
    userRole: string,
  ): Promise<ClaimDocument> {
    const query: Record<string, unknown> = {
      _id: new Types.ObjectId(claimId),
      organizationId: new Types.ObjectId(organizationId),
    };

    if (userRole === 'CUSTOMER') {
      query.customerId = new Types.ObjectId(userId);
    }

    const claim = await ClaimModel.findOne(query).lean();

    if (!claim) {
      throw new NotFoundError('Claim not found');
    }

    return claim as ClaimDocument;
  }

  async updateDraftClaim(
    organizationId: string,
    claimId: string,
    customerId: string,
    formData: Record<string, unknown>,
    amount: number,
  ): Promise<ClaimDocument> {
    const claim = await ClaimModel.findOneAndUpdate(
      {
        _id: new Types.ObjectId(claimId),
        organizationId: new Types.ObjectId(organizationId),
        customerId: new Types.ObjectId(customerId),
        status: 'DRAFT',
      },
      {
        $set: {
          formData,
          amount,
        },
      },
      {
        new: true,
        runValidators: true,
      },
    ).lean();

    if (!claim) {
      throw new NotFoundError('Draft claim not found');
    }

    return claim as ClaimDocument;
  }

  async submitClaim(
    organizationId: string,
    claimId: string,
    customerId: string,
    input: TSubmitClaimInput,
  ): Promise<ClaimDocument> {
    const claim = await ClaimModel.findOne({
      _id: new Types.ObjectId(input.claimId),
      organizationId: new Types.ObjectId(organizationId),
      customerId: new Types.ObjectId(customerId),
      status: 'DRAFT',
    });

    if (!claim) {
      throw new NotFoundError('Draft claim not found');
    }

    const formDefinition = await FormDefinitionModel.findOne({
      _id: claim.formVersionId,
      organizationId: new Types.ObjectId(organizationId),
    }).lean();

    if (!formDefinition) {
      throw new NotFoundError('The form definition used by this claim no longer exists');
    }

    const product = await InsuranceProductModel.findOne({
      _id: claim.productId,
      organizationId: new Types.ObjectId(organizationId),
    }).lean();

    if (!product) {
      throw new NotFoundError('Insurance product not found');
    }

    const workflowDefinition = await WorkflowDefinitionModel.findOne({
      organizationId: new Types.ObjectId(organizationId),
      productId: claim.productId,
      status: 'PUBLISHED',
    })
      .sort({
        version: -1,
      })
      .lean();

    if (!workflowDefinition) {
      throw new NotFoundError('No published workflow definition found for this product');
    }

    const formData = {
      ...claim.formData,
      ...input.formData,
    };

    claimFormValidationService.validateFormData(formDefinition.definition, formData);

    const workflowContext = {
      amount: claim.amount,
      insuranceType: product.type,
      formData,
    };
    const workflowInitialization = workflowExecutionService.initializeClaimWorkflow(
      workflowDefinition as unknown as TWorkflowDefinition,
      workflowContext,
    );

    claim.formData = formData;
    claim.status = 'SUBMITTED';
    claim.submittedAt = new Date();
    claim.workflowVersionId = new Types.ObjectId(workflowInitialization.workflowDefinitionId);
    claim.workflowSnapshot = workflowInitialization.workflowSnapshot;
    claim.currentStageId = workflowInitialization.currentStageId;

    claim.history.push({
      action: 'SUBMITTED',
      actorId: new Types.ObjectId(customerId),
      toStageId: workflowInitialization.currentStageId,
      comment: 'Claim submitted',
      metadata: {
        workflowVersion: workflowInitialization.workflowVersion,
      },
      occurredAt: new Date(),
    });

    await claim.save();

    await auditService.createAuditLog({
      organizationId,
      actorId: customerId,
      entityType: 'CLAIM',
      entityId: claim._id.toString(),
      action: 'CLAIM_SUBMITTED',
      previousState: {
        status: 'DRAFT',
      },
      newState: {
        status: 'SUBMITTED',
        currentStageId: claim.currentStageId,
      },
      metadata: {
        workflowVersion: workflowInitialization.workflowVersion,
      },
    });

    return claim;
  }

  async performClaimAction(
    organizationId: string,
    userId: string,
    userRole: string,
    claimId: string,
    input: TClaimActionInput,
  ): Promise<ClaimDocument> {
    const claim = await ClaimModel.findOne({
      _id: new Types.ObjectId(claimId),
      organizationId: new Types.ObjectId(organizationId),
    });

    if (!claim) {
      throw new NotFoundError('Claim not found');
    }

    if (claim.status === 'DRAFT') {
      throw new ApiError(400, 'Submit the claim before performing workflow actions');
    }

    const workflowDefinition = await WorkflowDefinitionModel.findOne({
      _id: claim.workflowVersionId,
      organizationId: new Types.ObjectId(organizationId),
    }).lean();

    if (!workflowDefinition) {
      throw new NotFoundError('Workflow definition not found for this claim');
    }

    const currentStage = workflowDefinition.stages.find(
      (stage) => stage.id === claim.currentStageId,
    );

    if (!currentStage) {
      throw new NotFoundError('Current workflow stage not found');
    }

    if (currentStage.assignedRole !== userRole) {
      throw new ApiError(403, 'You are not allowed to perform this workflow action');
    }

    const fromStageId = currentStage.id;

    if (input.action === 'APPROVE') {
      if (currentStage.isFinalApproval) {
        claim.status = 'APPROVED';
        claim.completedAt = new Date();
        claim.approvedAmount = claim.amount;
      } else {
        const nextStageId = input.nextStageId ?? currentStage.onApproveNextStageId;

        const nextStage = workflowDefinition.stages.find((stage) => stage.id === nextStageId);

        if (!nextStage) {
          throw new NotFoundError('Next workflow stage not found');
        }

        claim.currentStageId = nextStage.id;
        claim.status = 'UNDER_REVIEW';
      }

      claim.history.push({
        action: 'APPROVED',
        actorId: new Types.ObjectId(userId),
        fromStageId,
        toStageId: claim.currentStageId,
        comment: input.comment,
        occurredAt: new Date(),
      });

      await notificationService.createNotification({
        organizationId,
        recipientId: claim.customerId.toString(),
        type: 'CLAIM_APPROVED',
        title: 'Claim approved',
        message: `Your claim ${claim._id.toString()} has been approved.`,
        entityType: 'CLAIM',
        entityId: claim._id.toString(),
      });
    }

    if (input.action === 'REJECT') {
      claim.status = currentStage.onRejectStatus ?? 'REJECTED';

      if (claim.status === 'REJECTED') {
        claim.completedAt = new Date();
      }

      claim.history.push({
        action: 'REJECTED',
        actorId: new Types.ObjectId(userId),
        fromStageId,
        comment: input.comment,
        occurredAt: new Date(),
      });

      await notificationService.createNotification({
        organizationId,
        recipientId: claim.customerId.toString(),
        type: 'CLAIM_REJECTED',
        title: 'Claim rejected',
        message: input.comment ?? 'Your claim has been rejected.',
        entityType: 'CLAIM',
        entityId: claim._id.toString(),
      });
    }

    if (input.action === 'REQUEST_INFORMATION') {
      claim.status = 'AWAITING_INFORMATION';

      claim.history.push({
        action: 'REQUEST_INFORMATION',
        actorId: new Types.ObjectId(userId),
        fromStageId,
        comment: input.requestedInformation,
        occurredAt: new Date(),
      });

      await notificationService.createNotification({
        organizationId,
        recipientId: claim.customerId.toString(),
        type: 'CLAIM_INFORMATION_REQUESTED',
        title: 'Additional information requested',
        message: input.requestedInformation ?? 'Additional information is required for your claim.',
        entityType: 'CLAIM',
        entityId: claim._id.toString(),
      });
    }

    if (input.action === 'FORWARD') {
      const nextStageId = input.nextStageId;

      if (!nextStageId) {
        throw new ApiError(400, 'nextStageId is required to forward a claim');
      }

      const nextStage = workflowDefinition.stages.find((stage) => stage.id === nextStageId);

      if (!nextStage) {
        throw new NotFoundError('Target workflow stage not found');
      }

      claim.currentStageId = nextStage.id;
      claim.status = 'UNDER_REVIEW';

      claim.history.push({
        action: 'FORWARDED',
        actorId: new Types.ObjectId(userId),
        fromStageId,
        toStageId: nextStage.id,
        comment: input.comment,
        occurredAt: new Date(),
      });
    }

    await claim.save();

    return claim;
  }

  async cancelClaim(organizationId: string, claimId: string, customerId: string): Promise<void> {
    const result = await ClaimModel.updateOne(
      {
        _id: new Types.ObjectId(claimId),
        organizationId: new Types.ObjectId(organizationId),
        customerId: new Types.ObjectId(customerId),
        status: 'DRAFT',
      },
      {
        $set: {
          status: 'CANCELLED',
        },
      },
    );

    if (result.matchedCount === 0) {
      throw new NotFoundError('Draft claim not found');
    }
  }
}
