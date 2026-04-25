import { filterOptions } from "@/config";
import { Fragment } from "react";
import { Label } from "../ui/label";
import { Checkbox } from "../ui/checkbox";
import { Separator } from "../ui/separator";

function ProductFilter({ filters, handleFilter }) {
  return (
    <div className="sticky top-24 overflow-hidden rounded-3xl border border-white/70 bg-white/85 shadow-xl shadow-slate-200/70 backdrop-blur-xl">
      <div className="border-b border-slate-100 bg-slate-950 px-5 py-4 text-white">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-200">
          Refine
        </p>
        <h2 className="mt-1 text-xl font-black">Filters</h2>
      </div>
      <div className="space-y-5 p-5">
        {Object.keys(filterOptions).map((keyItem) => (
          <Fragment key={keyItem}>
            <div>
              <h3 className="text-sm font-black uppercase tracking-[0.18em] text-slate-500">
                {keyItem}
              </h3>
              <div className="mt-3 grid gap-3">
                {filterOptions[keyItem].map((option) => (
                  <Label
                    key={option.id}
                    className="flex cursor-pointer items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50/80 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50"
                  >
                    <Checkbox
                      checked={
                        filters &&
                        Object.keys(filters).length > 0 &&
                        filters[keyItem] &&
                        filters[keyItem].indexOf(option.id) > -1
                      }
                      onCheckedChange={() => handleFilter(keyItem, option.id)}
                    />
                    {option.label}
                  </Label>
                ))}
              </div>
            </div>
            <Separator className="bg-slate-100" />
          </Fragment>
        ))}
      </div>
    </div>
  );
}

export default ProductFilter;
