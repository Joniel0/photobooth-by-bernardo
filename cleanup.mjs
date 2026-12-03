import { getStore } from "@netlify/blobs";

// Runs once a day and deletes sessions older than 24 hours.
export default async () => {
  const store = getStore("sessions");
  const { blobs } = await store.list();
  const now = Date.now();
  for (const { key } of blobs) {
    const rec = await store.get(key, { type: "json" });
    if (!rec || now - rec.data.createdAt >= 24 * 60 * 60 * 1000) {
      await store.delete(key);
    }
  }
};

export const config = { schedule: "@daily" };
