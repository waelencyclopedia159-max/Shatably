"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useReducer, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, RotateCcw } from "lucide-react";
import { assessBudget, calculateEstimate } from "@/lib/estimate/calculate";
import { toSearchParams } from "@/lib/estimate/query";
import { clearDraft, loadDraft, saveDraft } from "@/lib/estimate/storage";
import {
  initialWizardState,
  parseBudget,
  toApartmentInput,
  toEstimateInput,
  validateStep,
  type StepIndex,
  type WizardState,
} from "@/lib/estimate/wizard";
import { LiveEstimate } from "./LiveEstimate";
import { StepApartment } from "./StepApartment";
import { StepBudget } from "./StepBudget";
import { StepLevel } from "./StepLevel";
import { StepSummary } from "./StepSummary";
import { STEP_LABELS, Stepper } from "./Stepper";

type Action =
  | { type: "patch"; patch: Partial<WizardState> }
  | { type: "go"; step: StepIndex }
  | { type: "restore"; state: WizardState }
  | { type: "reset" };

function reducer(state: WizardState, action: Action): WizardState {
  switch (action.type) {
    case "patch":
      return { ...state, ...action.patch, step: state.step };
    case "go":
      return { ...state, step: action.step };
    case "restore":
      return action.state;
    case "reset":
      return initialWizardState;
  }
}

const STEP_INTRO = [
  "كل ما بياناتك أدق، التقدير بيبقى أقرب للواقع.",
  "اختار المستوى، وشوف التكلفة التقريبية لشقتك على كل مستوى.",
  "قولّنا ميزانيتك ونقارنها بالتكلفة المتوقعة.",
  "راجع إجاباتك، وعدّل أي حاجة قبل ما نعرضلك الصنايعية.",
];

export function EstimateWizard() {
  const router = useRouter();
  const [state, dispatch] = useReducer(reducer, initialWizardState);
  const [hydrated, setHydrated] = useState(false);
  const [showErrors, setShowErrors] = useState(false);
  const [editing, setEditing] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const moveFocus = useRef(false);

  // Restore a saved draft after mount (not during render, to avoid hydration mismatches).
  useEffect(() => {
    const draft = loadDraft();
    if (draft) dispatch({ type: "restore", state: draft });
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) saveDraft(state);
  }, [state, hydrated]);

  // After a step change, move focus and scroll to the new step heading.
  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    headingRef.current?.focus({ preventScroll: true });
    headingRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [state.step]);

  const apartment = useMemo(() => toApartmentInput(state), [state]);
  const input = useMemo(() => toEstimateInput(state), [state]);
  const estimate = useMemo(() => (input ? calculateEstimate(input) : null), [input]);
  const budget = parseBudget(state.budget);
  const assessment = estimate && budget !== null ? assessBudget(budget, estimate.total) : null;
  const errors = showErrors ? validateStep(state, state.step) : {};

  const goTo = (step: StepIndex) => {
    setShowErrors(false);
    moveFocus.current = true;
    dispatch({ type: "go", step });
  };

  const next = () => {
    if (Object.keys(validateStep(state, state.step)).length) {
      setShowErrors(true);
      requestAnimationFrame(() => document.querySelector<HTMLElement>("[data-invalid='true']")?.focus());
      return;
    }
    if (editing) {
      setEditing(false);
      goTo(3);
    } else {
      goTo((state.step + 1) as StepIndex);
    }
  };

  const edit = (step: StepIndex) => {
    setEditing(true);
    goTo(step);
  };

  const submit = () => {
    if (!input || budget === null) return;
    saveDraft(state);
    router.push(`/professionals?${toSearchParams({ input, budget }).toString()}`);
  };

  const reset = () => {
    clearDraft();
    setEditing(false);
    setShowErrors(false);
    moveFocus.current = true;
    dispatch({ type: "reset" });
  };

  const patch = (p: Partial<WizardState>) => dispatch({ type: "patch", patch: p });
  const isSummary = state.step === 3;

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_320px] lg:items-start">
      <div className="rounded-[1.75rem] bg-white p-5 shadow-card ring-1 ring-sand-200 sm:p-8">
        <Stepper current={state.step} onGo={(s) => { setEditing(false); goTo(s); }} />

        <div className="mt-8">
          <h2 ref={headingRef} tabIndex={-1} className="scroll-mt-24 text-2xl font-extrabold outline-none sm:text-3xl">
            {STEP_LABELS[state.step]}
          </h2>
          <p className="mb-6 mt-1 text-ink-500">{STEP_INTRO[state.step]}</p>

          <div key={state.step} className="rise">
            {state.step === 0 && <StepApartment state={state} errors={errors} onChange={patch} />}
            {state.step === 1 && <StepLevel state={state} errors={errors} apartment={apartment} onChange={patch} />}
            {state.step === 2 && (
              <StepBudget state={state} errors={errors} apartment={apartment} estimate={estimate} budget={budget} onChange={patch} />
            )}
            {isSummary && input && estimate && budget !== null && (
              <StepSummary input={input} estimate={estimate} budget={budget} onEdit={edit} onSubmit={submit} />
            )}
            {isSummary && !(input && estimate && budget !== null) && (
              <p className="rounded-2xl bg-amber-50 p-4 text-amber-950" role="alert">
                فيه بيانات ناقصة. ارجع لخطوات الحساب وكمّلها.
              </p>
            )}
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between gap-3 border-t border-sand-200 pt-5">
          {state.step > 0 ? (
            <button
              type="button"
              onClick={() => { setEditing(false); goTo((state.step - 1) as StepIndex); }}
              className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 font-bold text-ink transition hover:bg-sand-100"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
              السابق
            </button>
          ) : (
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold text-ink-500 transition hover:bg-sand-100"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              مسح البيانات
            </button>
          )}

          {!isSummary && (
            <button
              type="button"
              onClick={next}
              className="inline-flex items-center gap-2 rounded-2xl bg-ink px-6 py-3 font-bold text-sand-50 transition hover:bg-ink-800 active:scale-[.98]"
            >
              {editing ? "حفظ ورجوع للملخص" : state.step === 2 ? "راجع الملخص" : "التالي"}
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      <LiveEstimate estimate={estimate} levelId={state.levelId} assessment={assessment} />
    </div>
  );
}
