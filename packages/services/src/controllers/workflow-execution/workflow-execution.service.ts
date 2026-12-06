import type { Types } from 'mongoose';
import type { TWorkflowCondition, TWorkflowDefinition, TWorkflowStage } from '@org/validations';
import { NotFoundError } from '../../common/api-error.js';

export type TClaimWorkflowContext = {
  amount: number;
  insuranceType: string;
  formData: Record<string, unknown>;
};

export type TWorkflowInitializationResult = {
  workflowDefinitionId: string;
  workflowVersion: number;
  currentStageId: string;
  workflowSnapshot: {
    workflowDefinitionId: string;
    version: number;
    name: string;
    stages: TWorkflowStage[];
  };
};

export class WorkflowExecutionService {
  initializeClaimWorkflow(
    workflowDefinition: TWorkflowDefinition,
    context: TClaimWorkflowContext,
  ): TWorkflowInitializationResult {
    const firstStage = this.findFirstEligibleStage(workflowDefinition.stages, context);

    if (!firstStage) {
      throw new NotFoundError('No eligible workflow stage found for this claim');
    }

    return {
      workflowDefinitionId: workflowDefinition?._id?.toString() as string,
      workflowVersion: workflowDefinition.version,
      currentStageId: firstStage.id,
      workflowSnapshot: {
        workflowDefinitionId: workflowDefinition?._id?.toString() as string,
        version: workflowDefinition.version,
        name: workflowDefinition.name,
        stages: workflowDefinition.stages,
      },
    };
  }

  findCurrentStage(
    workflowDefinition: TWorkflowDefinition,
    currentStageId: string,
  ): TWorkflowStage {
    const currentStage = workflowDefinition.stages.find((stage) => stage.id === currentStageId);

    if (!currentStage) {
      throw new NotFoundError('Current workflow stage not found');
    }

    return currentStage;
  }

  findNextStage(
    workflowDefinition: TWorkflowDefinition,
    currentStage: TWorkflowStage,
    context: TClaimWorkflowContext,
  ): TWorkflowStage | null {
    if (currentStage.isFinalApproval) {
      return null;
    }

    const nextStageId = currentStage.onApproveNextStageId;

    if (!nextStageId) {
      return null;
    }

    const nextStage = workflowDefinition.stages.find((stage) => stage.id === nextStageId);

    if (!nextStage) {
      throw new NotFoundError('Next workflow stage not found');
    }

    if (!this.areConditionsSatisfied(nextStage.conditions, context)) {
      return null;
    }

    return nextStage;
  }

  private findFirstEligibleStage(
    stages: TWorkflowStage[],
    context: TClaimWorkflowContext,
  ): TWorkflowStage | null {
    for (const stage of stages) {
      if (this.areConditionsSatisfied(stage.conditions, context)) {
        return stage;
      }
    }

    return null;
  }

  private areConditionsSatisfied(
    conditions: TWorkflowCondition[],
    context: TClaimWorkflowContext,
  ): boolean {
    if (!conditions.length) {
      return true;
    }

    return conditions.every((condition) => this.evaluateCondition(condition, context));
  }

  private evaluateCondition(
    condition: TWorkflowCondition,
    context: TClaimWorkflowContext,
  ): boolean {
    const actualValue = this.getConditionValue(condition, context);

    switch (condition.operator) {
      case 'EQUALS':
        return actualValue === condition.value;

      case 'NOT_EQUALS':
        return actualValue !== condition.value;

      case 'GREATER_THAN':
        return (
          typeof actualValue === 'number' &&
          typeof condition.value === 'number' &&
          actualValue > condition.value
        );

      case 'LESS_THAN':
        return (
          typeof actualValue === 'number' &&
          typeof condition.value === 'number' &&
          actualValue < condition.value
        );

      case 'GREATER_THAN_OR_EQUAL':
        return (
          typeof actualValue === 'number' &&
          typeof condition.value === 'number' &&
          actualValue >= condition.value
        );

      case 'LESS_THAN_OR_EQUAL':
        return (
          typeof actualValue === 'number' &&
          typeof condition.value === 'number' &&
          actualValue <= condition.value
        );

      case 'IN':
        return (
          Array.isArray(condition.value) &&
          condition.value.includes(actualValue as string | number | boolean)
        );

      default:
        return false;
    }
  }

  private getConditionValue(
    condition: TWorkflowCondition,
    context: TClaimWorkflowContext,
  ): string | number | boolean | undefined {
    if (condition.field === 'amount') {
      return context.amount;
    }

    if (condition.field === 'insuranceType') {
      return context.insuranceType;
    }

    if (condition.field === 'formData') {
      if (!condition.formDataFieldId) {
        return undefined;
      }

      const value = context.formData[condition.formDataFieldId];

      if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
        return value;
      }

      return undefined;
    }

    return undefined;
  }
}
