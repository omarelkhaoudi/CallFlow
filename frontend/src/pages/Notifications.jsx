import { BellRing, CheckCircle2, Goal, Trophy } from "lucide-react";
import { toast } from "sonner";
import { api } from "../api/client";
import { Card } from "../components/ui/Card";
import { useApiResource } from "../hooks/useApiResource";

const fallbackNotifications = [
  { icon: BellRing, title: "New assigned lead", body: "Mehdi Karim was assigned to Lina Saidi.", type: "Lead" },
  { icon: Trophy, title: "Signed contract", body: "Nadia El Fassi signed a new energy contract.", type: "Sales" },
  { icon: Goal, title: "Daily goal", body: "Team is 82% toward today's call target.", type: "Goal" },
  { icon: CheckCircle2, title: "Performance alert", body: "Yassine has crossed 30% conversion this week.", type: "Agent" }
];

export function Notifications() {
  const { data: notifications, setData } = useApiResource("/notifications", fallbackNotifications);

  async function markRead(item) {
    setData(notifications.map((notification) => notification.id === item.id ? { ...notification, read: true } : notification));
    if (!item.id) return;
    try {
      await api.patch(`/notifications/${item.id}/read`);
    } catch {
      toast.message("Notification marked locally");
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Notifications</h2>
        <p className="mt-1 text-white/50">Realtime alerts for assignments, contracts, performance, and goals.</p>
      </div>
      <div className="space-y-3">
        {notifications.map((notification) => {
          const Icon = notification.icon || BellRing;
          const body = notification.body || notification.message;
          const type = notification.type || "Info";
          return (
            <Card key={notification.id || notification.title} className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-teal-300/10 text-teal-300"><Icon size={20} /></div>
                <div>
                  <p className="font-semibold">{notification.title}</p>
                  <p className="text-sm text-white/50">{body}</p>
                </div>
              </div>
              <button onClick={() => markRead(notification)} className={`rounded-full px-3 py-1 text-xs ${notification.read ? "bg-white/5 text-white/35" : "bg-white/10 text-white/55"}`}>
                {notification.read ? "Read" : type}
              </button>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
