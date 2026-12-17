"use client";

import { useActionState } from "react";
import { startScan } from "./actions";
import type { ScanFormState } from "@/lib/schemas";

const initialState: ScanFormState = { error: null, url: "" };

export function ScanForm() {
  const [state, formAction, isPending] = useActionState(
    startScan,
    initialState,
  );

  return (
    <form action={formAction}>
      <label htmlFor="url">Adress att skanna</label>
      <input
        type="url"
        id="url"
        name="url"
        required
        placeholder="https://"
        defaultValue={state.url}
        aria-invalid={state.error ? true : undefined}
        aria-describedby={state.error ? "url-error" : undefined}
      />
      <button type="submit" disabled={isPending}>
        {isPending ? "Skannar..." : "Skanna"}
      </button>

      {state.error && (
        <p id="url-error" role="alert">
          {state.error}
        </p>
      )}
    </form>
  );
}
