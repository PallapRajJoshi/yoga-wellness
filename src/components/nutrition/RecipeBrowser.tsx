"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import type { RecipeCategory } from "@/types";
import { recipeCategories, recipes } from "@/data/recipes";
import { EASE } from "@/lib/utils";
import { TabPanel, Tabs } from "@/components/ui/Tabs";
import { RecipeCard } from "./RecipeCard";

type Filter = "all" | RecipeCategory;

/** Recipe grid with category tabs. Cards reflow smoothly when the filter changes. */
export function RecipeBrowser() {
  const [filter, setFilter] = useState<Filter>("all");
  const tabs = [
    { id: "all", label: "All recipes" },
    ...recipeCategories.map((c) => ({ id: c, label: c })),
  ];
  const shown = filter === "all" ? recipes : recipes.filter((r) => r.category === filter);

  return (
    <div>
      <Tabs
        tabs={tabs}
        activeId={filter}
        onChange={(id) => setFilter(id as Filter)}
        label="Recipe categories"
        idPrefix="recipes"
        className="mb-8"
      />
      <TabPanel prefix="recipes" id={filter}>
        <p className="sr-only" aria-live="polite">
          Showing {shown.length} recipes
        </p>
        <motion.ul layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map((r) => (
              <motion.li
                key={r.slug}
                layout
                initial={{ opacity: 0, scale: 0.96, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45, ease: EASE }}
              >
                <RecipeCard recipe={r} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </TabPanel>
    </div>
  );
}
