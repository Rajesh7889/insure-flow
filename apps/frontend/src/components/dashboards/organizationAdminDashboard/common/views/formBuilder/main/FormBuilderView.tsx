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

type TFormField = {
  id: string;
  label: string;
  type: 'TEXT' | 'NUMBER' | 'DATE' | 'DROPDOWN' | 'CHECKBOX' | 'RADIO' | 'FILE';
  required: boolean;
};

function SortableField({
  field,
  index,
  onUpdate,
  onRemove,
}: {
  field: TFormField;
  index: number;
  onUpdate: (index: number, key: keyof TFormField, value: string | boolean) => void;
  onRemove: (index: number) => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({
    id: field.id,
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

      <div className="mt-3 grid gap-3 md:grid-cols-3">
        <input
          className="input input-bordered"
          value={field.label}
          onChange={(event) => onUpdate(index, 'label', event.target.value)}
        />

        <select
          className="select select-bordered"
          value={field.type}
          onChange={(event) => onUpdate(index, 'type', event.target.value)}
        >
          <option value="TEXT">Text</option>
          <option value="NUMBER">Number</option>
          <option value="DATE">Date</option>
          <option value="DROPDOWN">Dropdown</option>
          <option value="CHECKBOX">Checkbox</option>
          <option value="RADIO">Radio Button</option>
          <option value="FILE">File Upload</option>
        </select>

        <label className="label cursor-pointer">
          <span className="label-text">Required</span>

          <input
            type="checkbox"
            className="checkbox"
            checked={field.required}
            onChange={(event) => onUpdate(index, 'required', event.target.checked)}
          />
        </label>
      </div>
    </div>
  );
}

export function FormBuilderView() {
  const [formName, setFormName] = useState('');
  const [fields, setFields] = useState<TFormField[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function addField() {
    setFields((previous) => [
      ...previous,
      {
        id: crypto.randomUUID(),
        label: `Field ${previous.length + 1}`,
        type: 'TEXT',
        required: false,
      },
    ]);
  }

  function updateField(index: number, key: keyof TFormField, value: string | boolean) {
    setFields((previous) =>
      previous.map((field, fieldIndex) =>
        fieldIndex === index
          ? {
              ...field,
              [key]: value,
            }
          : field,
      ),
    );
  }

  function removeField(index: number) {
    setFields((previous) => previous.filter((_, fieldIndex) => fieldIndex !== index));
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;

    if (!over || active.id === over.id) {
      return;
    }

    const oldIndex = fields.findIndex((field) => field.id === active.id);

    const newIndex = fields.findIndex((field) => field.id === over.id);

    setFields((previous) => arrayMove(previous, oldIndex, newIndex));
  }

  async function saveForm() {
    setIsLoading(true);
    setError(null);

    try {
      await apiClient.post('/claim-forms', {
        name: formName,
        definition: {
          fields,
          conditionalLogic: [],
        },
      });

      setFormName('');
      setFields([]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to save form');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-(--secondary) bg-(--primary) p-4">
        <h2 className="font-semibold text-(--primary)">Dynamic Claim Form Builder</h2>

        <input
          className="input input-bordered mt-4 w-full"
          placeholder="Form name"
          value={formName}
          onChange={(event) => setFormName(event.target.value)}
        />
      </div>

      <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext
          items={fields.map((field) => field.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="space-y-3">
            {fields.map((field, index) => (
              <SortableField
                key={field.id}
                field={field}
                index={index}
                onUpdate={updateField}
                onRemove={removeField}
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
        <Button label="Add Field" variant="outline" onClick={addField} />

        <Button label="Save Form" isLoading={isLoading} onClick={saveForm} />
      </div>
    </div>
  );
}
