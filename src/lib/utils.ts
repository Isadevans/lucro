import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Interface for tracking parameters
 */
export interface TrackingParams {
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_content: string;
  utm_term: string;
}

/**
 * Gets tracking parameters from URL query string first,
 * then from localStorage if available,
 * and falls back to default values if neither is available.
 */
export function getTrackingParams(): TrackingParams {
  // Default values to use as last resort

  // Initialize with default values
  const params: TrackingParams = {} as TrackingParams;

  // Browser environment check
  if (typeof window !== "undefined") {
    try {
      // Try to get individual UTM parameters from localStorage
      const trackingKeys: (keyof TrackingParams)[] = [
        "utm_source",
        "utm_medium",
        "utm_campaign",
        "utm_content",
        "utm_term"
      ];

      trackingKeys.forEach((key) => {
        const storedValue = localStorage.getItem(key);
        if (storedValue) {
          params[key] = storedValue;
        }
      });

      // Try to get from URL query string (highest priority)
      const urlParams = new URLSearchParams(window.location.search);
      trackingKeys.forEach((key) => {
        const value = urlParams.get(key);
        if (value) {
          params[key] = value;
        }
      });
    } catch (error) {
      console.error("Error accessing tracking parameters:", error);
    }
  }

  return params;
}
