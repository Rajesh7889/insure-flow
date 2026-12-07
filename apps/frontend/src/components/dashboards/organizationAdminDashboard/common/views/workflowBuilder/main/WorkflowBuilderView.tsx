'use client';

import { useState } from 'react';
import apiClient from '@/lib/api-client';
import { Button } from '@/components';

type TWorkflowStage = {
  name: string;
  assignedRole: string;
  approvalCondition: string;
};

export function WorkflowBuilderView() {
  const [workflowName, setWorkflowName] = useState('');
  const [stages, setStages] = useState<TWorkflowStage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function addStage() {
    setStages((previous) => [
      ...previous,
      {
        name: `Stage ${previous.length + 1}`,
        assignedRole: 'CLAIMS_OFFICER',
        approvalCondition: 'ALWAYS',
      },
    ]);
  }

  function updateStage(index: number, key: keyof TWorkflowStage, value: string) {
    setStages((previous) =>
      previous.map((stage, stageIndex) =>
        stageIndex === index
          ? {
              ...stage,
              [key]: value,
            }
          : stage,
      ),
    );
  }

  async function saveWorkflow() {
    setIsLoading(true);
    setError(null);

    try {
      await apiClient.post('/workflows', {
        name: workflowName,
        stages,
      });

      setWorkflowName('');
      setStages([]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to save workflow');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-(--secondary) bg-(--primary) p-4">
        <h2 className="font-semibold text-(--primary)">Approval Workflow Builder</h2>

        <p className="text-sm text-(--secondary)">
          Configure sequential approval stages, assigned roles and routing conditions.
        </p>

        <div className="form-control mt-4">
          <label className="label">
            <span className="label-text">Workflow Name</span>
          </label>

          <input
            className="input input-bordered w-full"
            value={workflowName}
            onChange={(event) => setWorkflowName(event.target.value)}
          />
        </div>
      </div>

      <div className="space-y-3">
        {stages.map((stage, index) => (
          <div key={index} className="rounded-xl border border-(--secondary) bg-(--primary) p-4">
            <div className="grid gap-3 md:grid-cols-3">
              <input
                className="input input-bordered"
                value={stage.name}
                onChange={(event) => updateStage(index, 'name', event.target.value)}
              />

              <select
                className="select select-bordered"
                value={stage.assignedRole}
                onChange={(event) => updateStage(index, 'assignedRole', event.target.value)}
              >
                <option value="CLAIMS_OFFICER">Claims Officer</option>

                <option value="REVIEWER">Reviewer</option>

                <option value="ORGANIZATION_ADMIN">Organization Admin</option>
              </select>

              <select
                className="select select-bordered"
                value={stage.approvalCondition}
                onChange={(event) => updateStage(index, 'approvalCondition', event.target.value)}
              >
                <option value="ALWAYS">Always</option>
                <option value="AMOUNT_ABOVE_THRESHOLD">Amount Above Threshold</option>
                <option value="INSURANCE_TYPE">Insurance Type</option>
              </select>
            </div>
          </div>
        ))}
      </div>

      {error && (
        <div className="alert alert-error">
          <span>{error}</span>
        </div>
      )}

      <div className="flex gap-2">
        <Button label="Add Stage" variant="outline" onClick={addStage} />

        <Button label="Save Workflow" isLoading={isLoading} onClick={saveWorkflow} />
      </div>
    </div>
  );
}
