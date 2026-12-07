"use client";

import * as React from "react";
import { Plus, Save, Sparkles, Trash2 } from "lucide-react";
import { useActionState } from "react";

import { saveBusinessAction } from "@/app/actions/business";
import { FormAlert } from "@/components/auth/form-alert";
import { FormSelect } from "@/components/ui/form-select";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  BUSINESS_CATEGORIES,
  PRICE_RANGES,
  SOCIAL_PLATFORMS,
  TARGET_AUDIENCES,
} from "@/lib/constants";
import type { Business, Product } from "@/lib/types";
import { cn } from "@/lib/utils";

type ProductRow = {
  key: string;
  name: string;
  price: string;
  description: string;
};

export function BusinessProfileForm({
  business,
  products,
  readOnly,
}: {
  business: Business | null;
  products: Product[];
  readOnly: boolean;
}) {
  const [state, formAction, pending] = useActionState(saveBusinessAction, null);

  const [description, setDescription] = React.useState(business?.description ?? "");
  const [rows, setRows] = React.useState<ProductRow[]>(() =>
    products.length > 0
      ? products.map((product) => ({
          key: product.id,
          name: product.name,
          price: product.price != null ? String(product.price) : "",
          description: product.description ?? "",
        }))
      : [{ key: "initial", name: "", price: "", description: "" }],
  );
  const [counter, setCounter] = React.useState(0);

  const updateRow = (key: string, field: keyof ProductRow, value: string) => {
    setRows((current) =>
      current.map((row) => (row.key === key ? { ...row, [field]: value } : row)),
    );
  };

  const addRow = () => {
    setCounter((value) => value + 1);
    setRows((current) => [
      ...current,
      { key: `new-${counter}-${current.length}`, name: "", price: "", description: "" },
    ]);
  };

  const removeRow = (key: string) => {
    setRows((current) => current.filter((row) => row.key !== key));
  };

  return (
    <form action={formAction} className="space-y-6">
      <FormAlert error={state?.error} message={state?.success} />

      <div className="rounded-2xl border border-border/70 bg-white shadow-soft">
        <div className="border-b border-border/70 px-5 py-4 sm:px-6">
          <h2 className="font-display text-base font-bold text-foreground">Brand basics</h2>
          <p className="mt-0.5 text-xs text-muted-foreground">
            The essentials the AI uses to understand your business.
          </p>
        </div>
        <div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-6">
          <div className="space-y-1.5">
            <Label htmlFor="name">Business name</Label>
            <Input
              id="name"
              name="name"
              placeholder="Bloom & Bean Café"
              defaultValue={business?.name ?? ""}
              disabled={readOnly}
              required
            />
          </div>

          <div className="space-y-1.5">
            <Label>Business category</Label>
            <FormSelect
              name="category"
              options={BUSINESS_CATEGORIES}
              defaultValue={business?.category ?? ""}
              placeholder="Choose a category"
              disabled={readOnly}
            />
          </div>

          <div className="space-y-1.5 sm:col-span-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="description">Business description</Label>
              <span className="text-[11px] text-muted-foreground">{description.length}/500</span>
            </div>
            <Textarea
              id="description"
              name="description"
              placeholder="What do you offer, what makes you different, and what does a typical customer love about you?"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              maxLength={500}
              rows={4}
              disabled={readOnly}
              required
            />
          </div>

          <div className="space-y-1.5 sm:col-span-2">
            <Label htmlFor="location">Location</Label>
            <Input
              id="location"
              name="location"
              placeholder="Neighborhood, city, state or service area"
              defaultValue={business?.location ?? ""}
              disabled={readOnly}
              required
            />
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-border/70 bg-white shadow-soft">
        <div className="border-b border-border/70 px-5 py-4 sm:px-6">
          <h2 className="font-display text-base font-bold text-foreground">
            Audience & positioning
          </h2>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Sharper targeting means more relevant content and offers.
          </p>
        </div>
        <div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-6">
          <div className="space-y-1.5">
            <Label htmlFor="targetAudience">Target audience</Label>
            <Input
              id="targetAudience"
              name="targetAudience"
              list="audience-options"
              placeholder="Young professionals and local families"
              defaultValue={business?.target_audience ?? ""}
              disabled={readOnly}
              required
            />
            <datalist id="audience-options">
              {TARGET_AUDIENCES.map((audience) => (
                <option key={audience} value={audience} />
              ))}
            </datalist>
            <p className="text-[11px] text-muted-foreground">
              Describe who you want to reach — be as specific as you like.
            </p>
          </div>

          <div className="space-y-1.5">
            <Label>Typical price range</Label>
            <FormSelect
              name="priceRange"
              options={PRICE_RANGES}
              defaultValue={business?.price_range ?? ""}
              placeholder="Select a price range"
              disabled={readOnly}
            />
          </div>

          <div className="space-y-2 sm:col-span-2">
            <Label>Preferred social media platforms</Label>
            <div className="flex flex-wrap gap-2">
              {SOCIAL_PLATFORMS.map((platform) => (
                <label key={platform} className={cn("cursor-pointer", readOnly && "cursor-not-allowed")}>
                  <input
                    type="checkbox"
                    name="platforms"
                    value={platform}
                    defaultChecked={business?.platforms?.includes(platform) ?? false}
                    disabled={readOnly}
                    className="peer sr-only"
                  />
                  <span className="inline-flex items-center rounded-full border border-border bg-white px-3 py-1.5 text-xs font-medium text-muted-foreground transition-all peer-checked:border-primary/40 peer-checked:bg-primary-soft peer-checked:text-primary peer-disabled:opacity-60 peer-focus-visible:ring-2 peer-focus-visible:ring-ring">
                    {platform}
                  </span>
                </label>
              ))}
            </div>
            <p className="text-[11px] text-muted-foreground">
              Select every channel you actively use. You can change this anytime.
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-border/70 bg-white shadow-soft">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/70 px-5 py-4 sm:px-6">
          <div>
            <h2 className="font-display text-base font-bold text-foreground">
              Products or services
            </h2>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Add your bestsellers so the AI can write about them.
            </p>
          </div>
          <Button type="button" variant="outline" size="sm" onClick={addRow} disabled={readOnly}>
            <Plus />
            Add item
          </Button>
        </div>

        <div className="space-y-4 p-5 sm:p-6">
          {rows.length === 0 && (
            <p className="rounded-xl border border-dashed border-border bg-slate-50/50 px-4 py-6 text-center text-xs text-muted-foreground">
              No products yet. Add your first product or service above.
            </p>
          )}

          {rows.map((row, index) => (
            <div key={row.key} className="rounded-xl border border-border/70 bg-slate-50/40 p-4">
              <div className="flex items-center justify-between">
                <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                  Item {index + 1}
                </p>
                {rows.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeRow(row.key)}
                    disabled={readOnly}
                    className="rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-rose-50 hover:text-rose-600 disabled:opacity-50"
                    aria-label={`Remove item ${index + 1}`}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
              <div className="mt-2.5 grid gap-3 sm:grid-cols-[1fr_130px]">
                <Input
                  name="productName"
                  placeholder="Product or service name"
                  value={row.name}
                  onChange={(event) => updateRow(row.key, "name", event.target.value)}
                  disabled={readOnly}
                />
                <Input
                  name="productPrice"
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="Price"
                  value={row.price}
                  onChange={(event) => updateRow(row.key, "price", event.target.value)}
                  disabled={readOnly}
                />
              </div>
              <Input
                name="productDescription"
                placeholder="Short description (optional)"
                value={row.description}
                onChange={(event) => updateRow(row.key, "description", event.target.value)}
                disabled={readOnly}
                className="mt-3"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col items-start gap-3 rounded-2xl border border-border/70 bg-white p-5 shadow-soft sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Sparkles className="h-4 w-4 text-primary" />
          Saved details immediately personalize your AI content and recommendations.
        </div>
        <Button type="submit" loading={pending} disabled={readOnly} size="lg" className="w-full sm:w-auto">
          <Save />
          Save business profile
        </Button>
      </div>
    </form>
  );
}
