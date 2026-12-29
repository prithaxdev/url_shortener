import type { ComponentProps, FormEvent, ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Fade } from "@/components/ui/fade";
import { cn } from "@/lib/utils";
import {
  EXPIRY_OPTIONS,
  LENGTHS,
  NO_UTM,
  type Draft,
  type FormError,
} from "../draft";

const cell = "hl-cell flex flex-col gap-2 px-5 py-4";
const firstCell = "sm:pl-8";

const Field = ({
  label,
  className,
  ...props
}: { label: string } & ComponentProps<"input">) => (
  <label className={cn(cell, "hl-field", className)}>
    <span className="text-caption">{label}</span>
    <input type="text" autoComplete="off" className="h-11" {...props} />
  </label>
);

const Choice = <T,>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly { label: string; value: T }[];
  value: T | undefined;
  onChange: (value: T) => void;
}) => (
  <div className={cell}>
    <span className="text-caption">{label}</span>
    <div role="group" aria-label={label} className="-ml-[9px] flex">
      {options.map((option) => (
        <button
          key={option.label}
          type="button"
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
          className="hl-option min-w-11 shrink-0 text-caption tabular-nums"
        >
          {option.label}
        </button>
      ))}
    </div>
  </div>
);

const Row = ({ children, className }: { children: ReactNode; className?: string }) => (
  <div className={cn("hl-frame border-x-0 [--cell:248px]", className)}>{children}</div>
);

interface UrlFormProps {
  draft: Draft;
  error: FormError | null;
  onChange: (patch: Partial<Draft>) => void;
  onSubmit: () => void;
}

const UrlForm = ({ draft, error, onChange, onSubmit }: UrlFormProps) => {
  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    onSubmit();
  };

  const invalid = (field: FormError["field"]) =>
    error?.field === field
      ? { "aria-invalid": true, "aria-describedby": "form-error" }
      : {};

  return (
    <Fade
      as="form"
      step={1}
      onSubmit={handleSubmit}
      noValidate
      className="cells-fade"
    >
      <div className="flex flex-wrap border-t border-line">
        <label className="hl-field flex min-w-0 flex-[999_1_280px] flex-col gap-1 px-5 pt-[18px] pb-5 sm:px-8">
          <span className="text-caption">Long URL</span>
          <input
            id="long-url"
            type="text"
            inputMode="url"
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            placeholder="Paste a long URL"
            value={draft.url}
            onChange={(e) => onChange({ url: e.target.value })}
            className="text-[28px] leading-[1.44] font-light tracking-[-0.03em]"
            {...invalid("url")}
          />
        </label>
        <Button type="submit" variant="cellSolid" size="hero" className="flex-[1_0_220px]">
          Zap it
        </Button>
      </div>

      {error && (
        <p
          key={error.message}
          id="form-error"
          role="alert"
          className="hl-fade-quick border-t border-line px-5 py-3 text-body sm:px-8"
        >
          {error.message}
        </p>
      )}

      <Row>
        <Field
          label="Custom alias"
          id="alias"
          maxLength={20}
          autoCapitalize="none"
          spellCheck={false}
          placeholder="my-link"
          value={draft.alias}
          onChange={(e) =>
            onChange({ alias: e.target.value.replace(/[^\w-]/g, "") })
          }
          className={firstCell}
          {...invalid("alias")}
        />
        <Choice
          label="Code length"
          options={LENGTHS}
          // An alias replaces the random code, so no length applies
          value={draft.alias ? undefined : draft.codeLength}
          onChange={(codeLength) => onChange({ codeLength, alias: "" })}
        />
        <Choice
          label="Link expiry"
          options={EXPIRY_OPTIONS}
          value={draft.expiryDays}
          onChange={(expiryDays) => onChange({ expiryDays })}
        />
        <Field
          label="Note, only visible to you"
          placeholder="What's this link for?"
          value={draft.note}
          onChange={(e) => onChange({ note: e.target.value })}
        />
        <div className={cell}>
          <span className="text-caption">UTM tracking</span>
          <button
            type="button"
            aria-expanded={draft.utm !== null}
            onClick={() => onChange({ utm: draft.utm ? null : NO_UTM })}
            className="hl-option -ml-[9px] self-start"
          >
            {draft.utm ? "Remove tags" : "Add tags"}
          </button>
        </div>
      </Row>

      {draft.utm && (
        <Row className="cells-fade-quick border-t-0">
          {(
            [
              ["source", "Source", "twitter"],
              ["medium", "Medium", "social"],
              ["campaign", "Campaign", "launch"],
            ] as const
          ).map(([key, label, example], i) => (
            <Field
              key={key}
              label={label}
              placeholder={example}
              value={draft.utm?.[key] ?? ""}
              onChange={(e) =>
                onChange({
                  utm: { ...NO_UTM, ...draft.utm, [key]: e.target.value },
                })
              }
              className={i === 0 ? firstCell : undefined}
            />
          ))}
        </Row>
      )}
    </Fade>
  );
};

export default UrlForm;
