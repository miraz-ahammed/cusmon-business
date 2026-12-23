"use client";

import { useActionState } from "react";
import { reserve, type FormState } from "@/app/contact/actions";

const fields = [
  { name: "name", label: "Name", type: "text", autoComplete: "name" },
  { name: "phone", label: "Phone", type: "tel", autoComplete: "tel" },
  { name: "date", label: "Date", type: "date" },
  { name: "time", label: "Time", type: "time" },
  { name: "guests", label: "Guests", type: "number", min: 1, max: 20 },
];

const initialState: FormState = { ok: false, message: "" };

export default function ReservationForm() {
  const [state, action, pending] = useActionState(reserve, initialState);

  return (
    <form action={action} className="space-y-4">
      {fields.map(({ label, ...field }) => (
        <label key={field.name} className="block">
          <span className="font-semibold">{label}</span>
          <input
            {...field}
            required
            defaultValue={state.values?.[field.name]}
            className="mt-1 block w-full rounded-xl border border-coffee/20 bg-white px-4 py-2"
          />
        </label>
      ))}

      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      <button
        type="submit"
        disabled={pending}
        className="cursor-pointer rounded-full bg-accent px-6 py-3 font-semibold text-cream disabled:opacity-60"
      >
        {pending ? "Sending..." : "Book a Table"}
      </button>

      <p role="status" className={state.ok ? "text-green-700" : "text-red-700"}>
        {state.message}
      </p>
    </form>
  );
}