"use client";

import { AnimatePresence, motion } from "motion/react";
import type { Skill } from "@/lib/types";
import { SkillCard } from "./skill-card";

export function PackReveal({
  open,
  skills,
  onDone,
}: {
  open: boolean;
  skills: Skill[];
  onDone: () => void;
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 grid place-items-center bg-obsidian/92 p-5 backdrop-blur"
          role="dialog"
          aria-modal="true"
          aria-label="Apertura de sobre"
        >
          <div className="w-full max-w-3xl text-center">
            <motion.p
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-[11px] uppercase tracking-[0.28em] text-ember"
            >
              Sobre inicial abierto
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 }}
              className="mt-2 font-display text-3xl font-semibold text-white"
            >
              Tu mazo de competencias
            </motion.h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-muted">
              Estas cartas representan habilidades que puedes desarrollar. La
              rareza es coleccionable: el dominio se gana con evidencia.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.id}
                  initial={{ opacity: 0, rotateY: 90, y: 24 }}
                  animate={{ opacity: 1, rotateY: 0, y: 0 }}
                  transition={{
                    delay: 0.3 + index * 0.22,
                    type: "spring",
                    stiffness: 160,
                    damping: 18,
                  }}
                  style={{ transformPerspective: 900 }}
                >
                  <SkillCard skill={skill} state="available" compact />
                </motion.div>
              ))}
            </div>

            <motion.button
              type="button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 + skills.length * 0.22 }}
              onClick={onDone}
              className="mt-8 rounded-xl bg-ember px-6 py-3 text-sm font-semibold text-obsidian transition-transform hover:scale-[1.02]"
            >
              Continuar a mi panel
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
