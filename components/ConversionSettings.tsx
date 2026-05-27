import { CONVERSION_TYPES } from "@/lib/constants";
import { AdvancedOptions } from "@/components/AdvancedOptions";

export function ConversionSettings() {
  return (
    <div className="space-y-5">
      <div>
        <p className="text-sm font-black uppercase tracking-[0.18em] text-coral">Object details</p>
        <label className="mt-3 block space-y-2 text-sm font-semibold">
          Describe the object
          <textarea
            name="objectDescription"
            rows={4}
            placeholder="Example: a matte black wireless mouse with a scroll wheel and curved sides"
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 dark:border-white/10 dark:bg-ink/80"
          />
        </label>
        <p className="mt-2 text-xs leading-5 text-slate-500 dark:text-slate-400">
          This helps the future AI reconstruction focus on the product shape, edges, and useful details.
        </p>
      </div>

      <div>
        <p className="text-sm font-black uppercase tracking-[0.18em] text-coral">Choose a style</p>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {CONVERSION_TYPES.map((type, index) => (
            <label
              key={type}
              className="cursor-pointer rounded-2xl border border-slate-200 bg-white/70 p-4 shadow-sm has-[:checked]:border-coral has-[:checked]:bg-coral/10 dark:border-white/10 dark:bg-white/5"
            >
              <input
                type="radio"
                name="type"
                value={type}
                defaultChecked={index === 0}
                className="sr-only"
              />
              <span className="text-sm font-black">{type}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <p className="text-sm font-black uppercase tracking-[0.18em] text-coral">Size</p>
        <div className="mt-3 grid gap-4 sm:grid-cols-3">
          {[
            ["width", "Width in mm", 100],
            ["height", "Height in mm", 100],
            ["depth", "Depth in mm", 8]
          ].map(([name, label, value]) => (
            <label key={String(name)} className="space-y-2 text-sm font-semibold">
              {label}
              <input
                name={String(name)}
                type="number"
                min="1"
                defaultValue={String(value)}
                required
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 dark:border-white/10 dark:bg-ink/80"
              />
            </label>
          ))}
        </div>
      </div>

      <AdvancedOptions />
    </div>
  );
}
