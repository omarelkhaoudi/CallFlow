import { Bell, Building2, KeyRound, Moon, UserCog } from "lucide-react";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { Field } from "../components/ui/Field";
import { useAuthStore } from "../store/authStore";

export function Settings() {
  const user = useAuthStore((state) => state.user);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Settings</h2>
        <p className="mt-1 text-white/50">Company profile, user preferences, password updates, and notifications.</p>
      </div>
      <div className="grid gap-6 xl:grid-cols-2">
        <Card>
          <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold"><Building2 size={20} className="text-teal-300" /> Company info</h3>
          <div className="grid gap-4">
            <Field label="Company name" defaultValue="CallFlow Energy Sales" />
            <Field label="Website" defaultValue="https://callflow.example" />
            <Field label="Billing email" defaultValue="finance@callflow.example" />
          </div>
          <Button className="mt-5">Save company</Button>
        </Card>
        <Card>
          <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold"><UserCog size={20} className="text-teal-300" /> User profile</h3>
          <div className="grid gap-4">
            <Field label="Full name" defaultValue={user?.name || "Omar Benali"} />
            <Field label="Email" defaultValue={user?.email || "admin@callflow.test"} />
            <Field label="Phone" defaultValue={user?.phone || "+212600000001"} />
          </div>
          <Button className="mt-5">Update profile</Button>
        </Card>
        <Card>
          <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold"><KeyRound size={20} className="text-teal-300" /> Password update</h3>
          <div className="grid gap-4">
            <Field label="Current password" type="password" />
            <Field label="New password" type="password" />
          </div>
          <Button className="mt-5">Change password</Button>
        </Card>
        <Card>
          <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold"><Bell size={20} className="text-teal-300" /> Preferences</h3>
          {[
            [Moon, "Dark mode", "Use the premium dark workspace by default"],
            [Bell, "Realtime notifications", "Alert agents when new leads arrive"]
          ].map(([Icon, title, body]) => (
            <div key={title} className="mb-3 flex items-center justify-between rounded-xl bg-white/5 p-4">
              <div className="flex items-center gap-3">
                <Icon size={18} className="text-teal-300" />
                <div><p className="font-semibold">{title}</p><p className="text-sm text-white/45">{body}</p></div>
              </div>
              <input type="checkbox" defaultChecked className="h-5 w-5 accent-teal-300" />
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}
