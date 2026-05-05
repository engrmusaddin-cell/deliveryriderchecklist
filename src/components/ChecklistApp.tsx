import { useEffect, useMemo, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";

const STORAGE_KEY = "rider-checklist-v1";

const sections = [
  {
    title: "Start of Day",
    priority: "urgent",
    items: [
      "Clock in (Sprinter app)",
      "Pass 5-question exam",
      "Attend pre-shift meeting",
      "Scan parcels",
      "Help unload & sort",
    ],
  },
  {
    title: "Before Leaving Hub",
    priority: "urgent",
    items: [
      "Cleared of pending parcels",
      "Cleared of backlog parcels",
      "Confirmed with supervisor",
    ],
  },
  {
    title: "Delivery Targets",
    priority: "urgent",
    items: [
      "60 parcels scanned",
      "50 POD completed",
      "POD rate > 70%",
      "100% customer contact",
      "Deliver by 11AM, 1PM, 3PM",
      "<2% RTS",
      "100% unsigned parcel inventory",
    ],
  },
  {
    title: "During Delivery",
    priority: "normal",
    items: [
      "Contact customer",
      "Push deliveries",
      "Handle parcels properly",
    ],
  },
  {
    title: "Payments",
    priority: "urgent",
    items: [
      "Process online payments",
      "Remit COD",
      "No shortage",
    ],
  },
  {
    title: "Problematic Parcels",
    priority: "normal",
    items: [
      "Tag correctly",
      "Upload valid photo",
      "Correct reason",
    ],
  },
  {
    title: "End of Day",
    priority: "urgent",
    items: [
      "Inventory (Admin)",
      "Clean area",
      "Clock out",
    ],
  },
  {
    title: "Uniform",
    priority: "normal",
    items: [
      "Red polo",
      "Pants",
      "Closed shoes",
    ],
  },
];

type CheckedState = Record<string, boolean>;

export default function ChecklistApp() {
  const [checked, setChecked] = useState<CheckedState>({});

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setChecked(JSON.parse(saved) as CheckedState);
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(checked));
  }, [checked]);

  const toggle = (key: string) => {
    setChecked((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const reset = () => {
    setChecked({});
    localStorage.removeItem(STORAGE_KEY);
  };

  const allItems = useMemo(() => sections.flatMap((s) => s.items), []);
  const total = allItems.length;
  const completed = Object.values(checked).filter(Boolean).length;
  const progress = Math.round((completed / total) * 100);

  const priorityStyle = (priority: string) => {
    if (priority === "urgent") return "border-l-4 border-red-500 bg-red-50";
    return "border-l-4 border-blue-500 bg-blue-50";
  };

  return (
    <div className="p-4 grid gap-4 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold text-center">📦 Delivery Rider Checklist</h1>

      <div className="text-center">
        <p className="font-semibold">Progress: {completed}/{total} ({progress}%)</p>
        <div className="w-full bg-gray-200 rounded-full h-3 mt-1">
          <div
            className="bg-green-500 h-3 rounded-full transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <Button onClick={reset} className="w-full">🔄 Reset Checklist</Button>

      {sections.map((section, i) => (
        <Card key={i} className={priorityStyle(section.priority)}>
          <CardContent>
            <h2 className="text-lg font-semibold mb-2">
              {section.priority === "urgent" ? "🔥" : "📌"} {section.title}
            </h2>
            <div className="space-y-2">
              {section.items.map((item, j) => {
                const key = `${i}-${j}`;
                return (
                  <div key={key} className="flex items-center gap-2">
                    <Checkbox
                      checked={!!checked[key]}
                      onCheckedChange={() => toggle(key)}
                    />
                    <span className={checked[key] ? "line-through text-gray-400" : ""}>
                      {item}
                    </span>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
