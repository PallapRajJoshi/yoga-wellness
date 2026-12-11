"use client";

import { useState } from "react";
import type { DayKey } from "@/types";
import { days, schedule } from "@/data/schedule";
import { ClassCard } from "@/components/classes/ClassCard";
import { TabPanel, Tabs } from "@/components/ui/Tabs";

const PREFIX = "week";

export function WeeklySchedulePreview() {
  const [active, setActive] = useState<DayKey>("mon");
  const items = schedule.filter((s) => s.day === active);

  return (
    <div>
      <Tabs
        idPrefix={PREFIX}
        label="Choose a day"
        tabs={days.map((d) => ({ id: d.key, label: d.short }))}
        activeId={active}
        onChange={(id) => setActive(id as DayKey)}
      />
      <div className="mt-6">
        <TabPanel prefix={PREFIX} id={active}>
          <ul className="flex flex-col gap-3">
            {items.map((item) => (
              <li key={item.id}>
                <ClassCard item={item} />
              </li>
            ))}
          </ul>
        </TabPanel>
      </div>
    </div>
  );
}
