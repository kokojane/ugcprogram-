import fs from "fs";
import path from "path";

const FILE = path.join(process.cwd(), "data", "applications.json");

export type Application = {
  id: string;
  name: string;
  email: string;
  college: string;
  gradYear: string;
  tiktok: string;
  instagram: string;
  videoUrl: string;
  experienced: boolean;
  pitch: string;
  submittedAt: string;
};

function read(): Application[] {
  if (!fs.existsSync(FILE)) return [];
  try {
    return JSON.parse(fs.readFileSync(FILE, "utf-8"));
  } catch {
    return [];
  }
}

function write(data: Application[]) {
  fs.mkdirSync(path.dirname(FILE), { recursive: true });
  fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
}

export function saveApplication(
  input: Omit<Application, "id" | "submittedAt">
): Application {
  const apps = read();
  const app: Application = {
    ...input,
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    submittedAt: new Date().toISOString(),
  };
  write([...apps, app]);
  return app;
}

export function getApplications(): Application[] {
  return read();
}
