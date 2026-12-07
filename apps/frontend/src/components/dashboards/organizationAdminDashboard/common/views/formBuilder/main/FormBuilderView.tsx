'use client';

import { useState } from 'react';
import apiClient from '@/lib/api-client';
import { Button } from '@/components';

type TFormField = {
  name: string;
  label: string;
  type: string;
  required: boolean;
};

export function FormBuilderView() {
  const [formName, setFormName] = useState('');
  const [fields, setFields] = useState<TFormField[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function addField() {
    setFields((previous) => [
      ...previous,
      {
        name: `field_${previous.length + 1}`,
        label: `Field ${previous.length + 1}`,
        type: 'text',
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

  async function saveForm() {
    setIsLoading(true);
    setError(null);

    try {
      await apiClient.post('/claim-forms', {
        name: formName,
        fields,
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

        <p className="text-sm text-(--secondary)">
          Add fields, configure validation and save the form definition.
        </p>

        <div className="form-control mt-4">
          <label className="label">
            <span className="label-text">Form Name</span>
          </label>

          <input
            className="input input-bordered w-full"
            value={formName}
            onChange={(event) => setFormName(event.target.value)}
          />
        </div>
      </div>

      <div className="space-y-3">
        {fields.map((field, index) => (
          <div
            key={field.name}
            className="rounded-xl border border-(--secondary) bg-(--primary) p-4"
          >
            <div className="grid gap-3 md:grid-cols-3">
              <input
                className="input input-bordered"
                value={field.label}
                onChange={(event) => updateField(index, 'label', event.target.value)}
              />

              <select
                className="select select-bordered"
                value={field.type}
                onChange={(event) => updateField(index, 'type', event.target.value)}
              >
                <option value="text">Text</option>
                <option value="number">Number</option>
                <option value="date">Date</option>
                <option value="dropdown">Dropdown</option>
                <option value="checkbox">Checkbox</option>
                <option value="radio">Radio Button</option>
                <option value="file">File Upload</option>
              </select>

              <label className="label cursor-pointer">
                <span className="label-text">Required</span>

                <input
                  type="checkbox"
                  className="checkbox"
                  checked={field.required}
                  onChange={(event) => updateField(index, 'required', event.target.checked)}
                />
              </label>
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
        <Button label="Add Field" variant="outline" onClick={addField} />

        <Button label="Save Form" isLoading={isLoading} onClick={saveForm} />
      </div>
    </div>
  );
}
