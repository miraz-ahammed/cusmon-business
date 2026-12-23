"use server";

import { Resend } from "resend";

export type FormState = {
  ok: boolean;
  message: string;
  values?: Record<string, string>;
};

export async function reserve(_prev: FormState, formData: FormData): Promise<FormState> {
  const get = (key: string) => String(formData.get(key) ?? "").trim().slice(0, 100);
  const values = {
    name: get("name"),
    phone: get("phone"),
    date: get("date"),
    time: get("time"),
    guests: get("guests"),
  };
  const fail = (message: string): FormState => ({ ok: false, message, values });

  // Bots fill the hidden field, people do not
  if (get("website")) return fail("Something went wrong. Please try again.");

  const { name, phone, date, time, guests } = values;
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Dhaka" }).format(new Date());

  if (name.length < 2) return fail("Please enter your name.");
  if (!/^\+?[0-9\s-]{7,20}$/.test(phone)) return fail("Please enter a valid phone number.");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date < today) return fail("Please choose today or a later date.");

  const isFriday = new Date(`${date}T00:00:00Z`).getUTCDay() === 5;
  const [open, close] = isFriday ? ["14:00", "23:00"] : ["08:00", "22:00"];
  if (!/^\d{2}:\d{2}$/.test(time) || time < open || time > close) {
    return fail(`Please choose a time between ${open} and ${close}.`);
  }

  const count = Number(guests);
  if (!Number.isInteger(count) || count < 1 || count > 20) return fail("Guests must be between 1 and 20.");

  const key = process.env.RESEND_API_KEY;
  const to = process.env.RESERVATION_EMAIL;
  if (!key || !to) return fail("Email is not set up yet.");

  const { error } = await new Resend(key).emails.send({
    from: "Brew & Bite <onboarding@resend.dev>",
    to,
    subject: `New reservation: ${date} ${time}`,
    text: `Name: ${name}\nPhone: ${phone}\nDate: ${date}\nTime: ${time}\nGuests: ${count}`,
  });

  if (error) {
    console.error(error);
    return fail("Could not send your request. Please call us instead.");
  }

  return { ok: true, message: "Thank you! Your reservation request has been sent." };
}