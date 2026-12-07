import type * as React from "react";
import type { LucideIcon } from "lucide-react";

export type FieldValidationWash = "valid" | "invalid" | "optional" | "drift";

export interface StepComponentProps<TMaster = Record<string, unknown>> {
  masterData: TMaster;
  onSliceUpdate: (slice: Partial<TMaster>) => void;
  onValidateStep: () => Promise<unknown>;
}

export interface StepContract {
  id: number;
  label: string;
  icon: LucideIcon;
  component: React.ComponentType<StepComponentProps<Record<string, unknown>>>;
}

export interface UnifiedWizardBlueprint<TJurisdiction extends string = string> {
  jurisdiction: TJurisdiction;
  totalSteps: number;
  steps: readonly StepContract[];
  hasStagingPreview?: boolean;
}

export interface UnifiedWizardConductorProps<TJurisdiction extends string = string> {
  blueprint: UnifiedWizardBlueprint<TJurisdiction>;
  currentStep: number;
  isProcessing: boolean;
  isDirty: boolean;
  onNavigateToStep: (targetStep: number) => Promise<void>;
  onForward: () => Promise<void>;
  onBackward: () => void;
  onQuickSave?: () => Promise<void>;
  onPreview?: () => void;
  onFinalise?: () => Promise<void>;
  terminalLabel?: string;
  isPreviewActive: boolean;
  setIsPreviewActive: (active: boolean) => void;
  StagingPreviewComponent?: React.ComponentType<{
    onClose: () => void;
    onConfirm: () => Promise<void>;
    isSaving: boolean;
  }>;
  children: React.ReactNode;
}
