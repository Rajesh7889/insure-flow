'use client';

import { useState } from 'react';
import { DndContext, closestCenter, type DragEndEvent } from '@dnd-kit/core';
import {
  SortableContext,
  arrayMove,
  verticalListSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import apiClient from '@/lib/api-client';
import { Button } from '@/components';

type TWorkflowStage = {
  id: string;
  name: string;
  assignedRole: 'CLAIMS_OFFICER' | 'REVIEWER' | 'ORGANIZATION_ADMIN';
  condition: 'ALWAYS' | 'AMOUNT_ABOVE_THRESHOLD';
  threshold?: number;
};

function SortableStage({
  stage,
  index,
  onUpdate,
  onRemove,
}: {
  stage: TWorkflowStage;
  index: number;
  onUpdate: (index: number, key: keyof TWorkflowStage, value: string | number) => void;
  onRemove: (index: number) => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({
    id: stage.id,
  });

  return (
    <div
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
      }}
      className="rounded-xl border border-(--secondary) bg-(--primary) p-4"
    >
      <div className="flex items-center justify-between">
        <button type="button" className="btn btn-xs" {...attributes} {...listeners}>
          Drag
        </button>

        <button type="button" className="btn btn-xs btn-error" onClick={() => onRemove(index)}>
          Remove
        </button>
      </div>

      <div className="mt-3 grid gap-3 md:grid-cols-4">
        <input
          className="input input-bordered"
          value={stage.name}
          onChange={(event) => onUpdate(index, 'name', event.target.value)}
        />

        <select
          className="select select-bordered"
          value={stage.assignedRole}
          onChange={(event) => onUpdate(index, 'assignedRole', event.target.value)}
        >
          <option value="CLAIMS_OFFICER">Claims Officer</option>

          <option value="REVIEWER">Reviewer</option>

          <option value="ORGANIZATION_ADMIN">Organization Admin</option>
        </select>

        <select
          className="select select-bordered"
          value={stage.condition}
          onChange={(event) => onUpdate(index, 'condition', event.target.value)}
        >
          <option value="ALWAYS">Always</option>
          <option value="AMOUNT_ABOVE_THRESHOLD">Amount Above Threshold</option>
        </select>

        {stage.condition === 'AMOUNT_ABOVE_THRESHOLD' ? (
          <input
            type="number"
            className="input input-bordered"
            placeholder="Threshold"
            value={stage.threshold ?? ''}
            onChange={(event) => onUpdate(index, 'threshold', Number(event.target.value))}
          />
        ) : (
          <div />
        )}
      </div>
    </div>
  );
}

export function WorkflowBuilderView() {
  const [workflowName, setWorkflowName] = useState('');
  const [stages, setStages] = useState<TWorkflowStage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function addStage() {
    setStages((previous) => [
      ...previous,
      {
        id: crypto.randomUUID(),
        name: `Stage ${previous.length + 1}`,
        assignedRole: 'CLAIMS_OFFICER',
        condition: 'ALWAYS',
      },
    ]);
  }

  function updateStage(index: number, key: keyof TWorkflowStage, value: string | number) {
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

  function removeStage(index: number) {
    setStages((previous) => previous.filter((_, stageIndex) => stageIndex !== index));
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;

    if (!over || active.id === over.id) {
      return;
    }

    const oldIndex = stages.findIndex((stage) => stage.id === active.id);

    const newIndex = stages.findIndex((stage) => stage.id === over.id);

    setStages((previous) => arrayMove(previous, oldIndex, newIndex));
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

        <input
          className="input input-bordered mt-4 w-full"
          placeholder="Workflow name"
          value={workflowName}
          onChange={(event) => setWorkflowName(event.target.value)}
        />
      </div>

      <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext
          items={stages.map((stage) => stage.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="space-y-3">
            {stages.map((stage, index) => (
              <SortableStage
                key={stage.id}
                stage={stage}
                index={index}
                onUpdate={updateStage}
                onRemove={removeStage}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>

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
