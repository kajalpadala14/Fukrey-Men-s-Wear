"use client";

import React, { useEffect, useState } from "react";
import { useStore } from "@/hooks/useStore";
import type { StoreSettings } from "@/config/site";

export default function AdminSettingsPage() {
  const { storeSettings, updateStoreSettings } = useStore();
  const [form, setForm] = useState<StoreSettings>(storeSettings);

  useEffect(() => {
    setForm(storeSettings);
  }, [storeSettings]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateStoreSettings({
      ...form,
      phoneHref: `tel:${form.phone.replace(/\s+/g, "")}`,
    });
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-xl font-black tracking-tight text-[#171717] uppercase">
          Store &amp; Footer Settings
        </h1>
        <p className="mt-1 text-xs text-neutral-500">
          Update store timings, Bijapur address, phone, Google Maps link, and
          verified social media URLs. Leave Instagram/Facebook blank until verified.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-xl border border-neutral-200 bg-white p-6"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-bold text-[#171717]">
              Tagline
            </label>
            <input
              type="text"
              value={form.tagline}
              onChange={(e) => setForm({ ...form, tagline: e.target.value })}
              className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-xs"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold text-[#171717]">
              Phone Number
            </label>
            <input
              type="text"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-xs"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs font-bold text-[#171717]">
            Store Address
          </label>
          <input
            type="text"
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
            className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-xs"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-bold text-[#171717]">
              Store Timings
            </label>
            <input
              type="text"
              value={form.timings}
              onChange={(e) => setForm({ ...form, timings: e.target.value })}
              className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-xs"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold text-[#171717]">
              Timings Note
            </label>
            <input
              type="text"
              value={form.timingsNote}
              onChange={(e) => setForm({ ...form, timingsNote: e.target.value })}
              className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-xs"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs font-bold text-[#171717]">
            Google Maps URL
          </label>
          <input
            type="url"
            value={form.mapsUrl}
            onChange={(e) => setForm({ ...form, mapsUrl: e.target.value })}
            className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-xs"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-bold text-[#171717]">
            WhatsApp URL
          </label>
          <input
            type="url"
            value={form.whatsappUrl}
            onChange={(e) => setForm({ ...form, whatsappUrl: e.target.value })}
            className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-xs"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-bold text-[#171717]">
              Verified Instagram URL (Optional)
            </label>
            <input
              type="url"
              placeholder="https://instagram.com/..."
              value={form.instagramUrl}
              onChange={(e) =>
                setForm({ ...form, instagramUrl: e.target.value })
              }
              className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-xs"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold text-[#171717]">
              Verified Facebook URL (Optional)
            </label>
            <input
              type="url"
              placeholder="https://facebook.com/..."
              value={form.facebookUrl}
              onChange={(e) => setForm({ ...form, facebookUrl: e.target.value })}
              className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-xs"
            />
          </div>
        </div>

        <button
          type="submit"
          className="rounded-lg bg-[#171717] px-6 py-2.5 text-xs font-bold text-white uppercase transition-colors hover:bg-[#C52E3D]"
        >
          Save Store Settings
        </button>
      </form>
    </div>
  );
}
