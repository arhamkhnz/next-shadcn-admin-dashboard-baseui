"use client";

import type { CSSProperties } from "react";

import { Ban, RotateCcw, Settings } from "lucide-react";
import { useShallow } from "zustand/react/shallow";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { fontOptions } from "@/lib/fonts/registry";
import {
  CONTENT_LAYOUT_OPTIONS,
  NAVBAR_STYLE_OPTIONS,
  SIDEBAR_COLLAPSIBLE_OPTIONS,
  SIDEBAR_VARIANT_OPTIONS,
} from "@/lib/preferences/layout";
import { isPreferenceValue, type PreferenceKey } from "@/lib/preferences/preferences-config";
import { THEME_MODE_OPTIONS, THEME_PRESET_OPTIONS, THEME_RADIUS_OPTIONS } from "@/lib/preferences/theme";
import { usePreferencesStore } from "@/stores/preferences/preferences-provider";

const themePresetItems = THEME_PRESET_OPTIONS.map(({ label, value, primary }) => ({
  value,
  label: (
    <span className="flex items-center gap-1.5">
      <span
        aria-hidden
        className="size-2.5 rounded-full bg-(--preset-light) dark:bg-(--preset-dark)"
        style={{ "--preset-light": primary.light, "--preset-dark": primary.dark } as CSSProperties}
      />
      {label}
    </span>
  ),
}));

const fontItems = fontOptions.map(({ key, label }) => ({ value: key, label }));

export function LayoutControls() {
  const { values, setPreference, resetPreferences } = usePreferencesStore(
    useShallow((state) => ({
      values: state.values,
      setPreference: state.setPreference,
      resetPreferences: state.resetPreferences,
    })),
  );

  function updatePreference<K extends PreferenceKey>(key: K, value: unknown) {
    if (isPreferenceValue(key, value)) {
      setPreference(key, value);
    }
  }

  return (
    <Popover>
      <PopoverTrigger render={<Button size="icon" aria-label="Open preferences" />}>
        <Settings />
      </PopoverTrigger>
      <PopoverContent align="end" className="max-h-(--available-height) overflow-y-auto">
        <div className="flex flex-col gap-5">
          <div className="space-y-1.5">
            <h4 className="text-sm leading-none font-medium">Preferences</h4>
            <p className="text-muted-foreground text-xs">Customize your dashboard layout preferences.</p>
          </div>
          <div className="space-y-3 **:data-[slot=toggle-group]:w-full **:data-[slot=toggle-group-item]:flex-1 **:data-[slot=toggle-group-item]:text-xs">
            <div className="space-y-1">
              <Label className="text-xs font-medium">Theme Preset</Label>
              <Select
                items={themePresetItems}
                value={values.theme_preset}
                onValueChange={(value) => updatePreference("theme_preset", value)}
              >
                <SelectTrigger size="sm" className="w-full text-xs">
                  <SelectValue placeholder="Preset" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {themePresetItems.map(({ label, value }) => (
                      <SelectItem key={value} value={value} className="text-xs">
                        {label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1">
              <Label className="text-xs font-medium">Fonts</Label>
              <Select
                items={fontItems}
                value={values.font}
                onValueChange={(value) => updatePreference("font", value)}
              >
                <SelectTrigger size="sm" className="w-full text-xs">
                  <SelectValue placeholder="Select font" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {fontItems.map(({ label, value }) => (
                      <SelectItem key={value} value={value} className="text-xs">
                        {label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col gap-1">
              <div className="flex h-4 items-center justify-between">
                <Label id="theme-radius-label" className="text-xs font-medium">
                  Border Radius
                </Label>
                {values.theme_radius !== "default" && (
                  <Button
                    type="button"
                    size="icon-xs"
                    variant="ghost"
                    aria-label="Reset border radius"
                    title="Use preset radius"
                    onClick={() => setPreference("theme_radius", "default")}
                  >
                    <RotateCcw aria-hidden />
                  </Button>
                )}
              </div>
              <ToggleGroup
                aria-labelledby="theme-radius-label"
                size="sm"
                spacing={0}
                variant="outline"
                value={values.theme_radius === "default" ? [] : [values.theme_radius]}
                onValueChange={([value]) => updatePreference("theme_radius", value)}
              >
                {THEME_RADIUS_OPTIONS.map(({ label, value }) => (
                  <ToggleGroupItem key={value} value={value} aria-label={label}>
                    {value === "none" ? <Ban aria-hidden /> : label}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            </div>

            <div className="flex flex-col gap-1">
              <Label className="text-xs font-medium">Theme Mode</Label>
              <ToggleGroup
                size="sm"
                spacing={0}
                variant="outline"
                value={[values.theme_mode]}
                onValueChange={([value]) => updatePreference("theme_mode", value)}
              >
                {THEME_MODE_OPTIONS.map(({ label, value }) => (
                  <ToggleGroupItem key={value} value={value} aria-label={`Toggle ${value}`}>
                    {label}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            </div>

            <div className="flex flex-col gap-1">
              <Label className="text-xs font-medium">Page Layout</Label>
              <ToggleGroup
                size="sm"
                spacing={0}
                variant="outline"
                value={[values.content_layout]}
                onValueChange={([value]) => updatePreference("content_layout", value)}
              >
                {CONTENT_LAYOUT_OPTIONS.map(({ label, value }) => (
                  <ToggleGroupItem key={value} value={value} aria-label={`Toggle ${value}`}>
                    {label}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            </div>

            <div className="flex flex-col gap-1">
              <Label className="text-xs font-medium">Navbar Behavior</Label>
              <ToggleGroup
                size="sm"
                spacing={0}
                variant="outline"
                value={[values.navbar_style]}
                onValueChange={([value]) => updatePreference("navbar_style", value)}
              >
                {NAVBAR_STYLE_OPTIONS.map(({ label, value }) => (
                  <ToggleGroupItem key={value} value={value} aria-label={`Toggle ${value}`}>
                    {label}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            </div>

            <div className="flex flex-col gap-1">
              <Label className="text-xs font-medium">Sidebar Style</Label>
              <ToggleGroup
                size="sm"
                spacing={0}
                variant="outline"
                value={[values.sidebar_variant]}
                onValueChange={([value]) => updatePreference("sidebar_variant", value)}
              >
                {SIDEBAR_VARIANT_OPTIONS.map(({ label, value }) => (
                  <ToggleGroupItem key={value} value={value} aria-label={`Toggle ${value}`}>
                    {label}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            </div>

            <div className="flex flex-col gap-1">
              <Label className="text-xs font-medium">Sidebar Collapse Mode</Label>
              <ToggleGroup
                size="sm"
                spacing={0}
                variant="outline"
                value={[values.sidebar_collapsible]}
                onValueChange={([value]) => updatePreference("sidebar_collapsible", value)}
              >
                {SIDEBAR_COLLAPSIBLE_OPTIONS.map(({ label, value }) => (
                  <ToggleGroupItem key={value} value={value} aria-label={`Toggle ${value}`}>
                    {label}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            </div>

            <Button type="button" size="sm" variant="outline" className="w-full text-xs" onClick={resetPreferences}>
              Restore Defaults
            </Button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
